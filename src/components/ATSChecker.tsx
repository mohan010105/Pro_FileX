import { useState } from "react";
import { motion } from "framer-motion";
import { Upload, FileText, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import * as pdfjsLib from "pdfjs-dist";
import mammoth from "mammoth";

// Set up PDF.js worker with local copy
pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url
).toString();

interface ATSResult {
  score: number;
  breakdown: {
    keywords: number;
    formatting: number;
    skills: number;
    summary: number;
  };
  feedback: string;
}

export default function ATSChecker() {
  const [loading, setLoading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<ATSResult | null>(null);
  const [fileName, setFileName] = useState("");
  const [extractedText, setExtractedText] = useState("");

  const extractTextFromPDF = async (file: File): Promise<string> => {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    let fullText = "";

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const textContent = await page.getTextContent();
      const pageText = textContent.items
        .map((item: any) => item.str)
        .join(" ");
      fullText += pageText + "\n";
    }

    return fullText;
  };

  const extractTextFromDOCX = async (file: File): Promise<string> => {
    const arrayBuffer = await file.arrayBuffer();
    const result = await mammoth.extractRawText({ arrayBuffer });
    return result.value;
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    setLoading(true);
    setResult(null);
    setAnalyzing(false);

    try {
      let resumeText = "";

      if (file.type === "application/pdf") {
        resumeText = await extractTextFromPDF(file);
      } else if (
        file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      ) {
        resumeText = await extractTextFromDOCX(file);
      } else {
        toast.error("Please upload a PDF or DOCX file");
        setLoading(false);
        return;
      }

      if (!resumeText.trim()) {
        toast.error("Could not extract text from the file");
        setLoading(false);
        return;
      }

      setExtractedText(resumeText);
      setLoading(false);
      toast.success("File uploaded successfully! Click 'Check ATS Score' to analyze.");
    } catch (error) {
      console.error("File upload error:", error);
      toast.error("Failed to process file");
      setLoading(false);
    }
  };

  const handleCheckScore = async () => {
    if (!extractedText) {
      toast.error("Please upload a file first");
      return;
    }
    await analyzeResume(extractedText);
  };

  const analyzeResume = async (resumeText: string) => {
    setAnalyzing(true);
    try {
      const { data, error } = await supabase.functions.invoke("analyze-ats", {
        body: { resumeText },
      });

      if (error) throw error;

      setResult(data);
      toast.success("Analysis complete!");
    } catch (error: any) {
      console.error("Analysis error:", error);
      toast.error(error.message || "Failed to analyze resume");
    } finally {
      setAnalyzing(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-500";
    if (score >= 60) return "text-yellow-500";
    return "text-red-500";
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return "Excellent";
    if (score >= 60) return "Good";
    return "Needs Improvement";
  };

  return (
    <div className="space-y-6">
      <div className="glass-card p-8 rounded-2xl">
        <h2 className="text-2xl font-bold mb-4 text-gradient">
          ATS Resume Score Checker
        </h2>
        <p className="text-muted-foreground mb-6">
          Upload your resume to get an instant ATS compatibility score and feedback
        </p>

        <label
          htmlFor="resume-upload"
          className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-primary/50 rounded-xl cursor-pointer hover:border-primary transition-colors"
        >
          <div className="flex flex-col items-center justify-center pt-5 pb-6">
            <Upload className="w-10 h-10 mb-3 text-primary" />
            <p className="mb-2 text-sm">
              <span className="font-semibold">Click to upload</span> or drag and drop
            </p>
            <p className="text-xs text-muted-foreground">PDF or DOCX (MAX. 10MB)</p>
          </div>
          <input
            id="resume-upload"
            type="file"
            className="hidden"
            accept=".pdf,.docx"
            onChange={handleFileUpload}
            disabled={loading || analyzing}
          />
        </label>

        {fileName && (
          <div className="mt-4 space-y-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <FileText className="w-4 h-4" />
              <span>{fileName}</span>
            </div>
            <Button
              onClick={handleCheckScore}
              disabled={analyzing || !extractedText}
              className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90"
            >
              {analyzing ? "Analyzing..." : "Check ATS Score"}
            </Button>
          </div>
        )}
      </div>

      {(loading || analyzing) && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-8 rounded-2xl text-center"
        >
          <div className="flex flex-col items-center gap-4">
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin" />
            <p className="text-muted-foreground">
              {loading ? "Processing file..." : "Analyzing resume..."}
            </p>
          </div>
        </motion.div>
      )}

      {result && !analyzing && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="glass-card p-8 rounded-2xl text-center">
            <h3 className="text-lg font-semibold mb-4">ATS Score</h3>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", duration: 0.6 }}
              className="relative inline-flex items-center justify-center"
            >
              <svg className="w-40 h-40 transform -rotate-90">
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  stroke="currentColor"
                  strokeWidth="10"
                  fill="none"
                  className="text-muted"
                />
                <motion.circle
                  cx="80"
                  cy="80"
                  r="70"
                  stroke="currentColor"
                  strokeWidth="10"
                  fill="none"
                  strokeLinecap="round"
                  className={getScoreColor(result.score)}
                  initial={{ strokeDasharray: "0 440" }}
                  animate={{
                    strokeDasharray: `${(result.score / 100) * 440} 440`,
                  }}
                  transition={{ duration: 1, ease: "easeOut" }}
                />
              </svg>
              <div className="absolute">
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className={`text-4xl font-bold ${getScoreColor(result.score)}`}
                >
                  {result.score}
                </motion.p>
                <p className="text-sm text-muted-foreground">
                  {getScoreLabel(result.score)}
                </p>
              </div>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {Object.entries(result.breakdown).map(([key, value]) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="glass-card p-4 rounded-xl"
              >
                <h4 className="text-sm font-medium capitalize mb-2">{key}</h4>
                <div className="flex items-center gap-3">
                  <div className="flex-1 bg-muted rounded-full h-2">
                    <motion.div
                      className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${(value / 25) * 100}%` }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                    />
                  </div>
                  <span className="text-sm font-bold">{value}/25</span>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-6 rounded-2xl"
          >
            <h4 className="text-lg font-semibold mb-3">Feedback</h4>
            <p className="text-muted-foreground">{result.feedback}</p>
          </motion.div>

          <Button
            onClick={() => {
              setResult(null);
              setFileName("");
            }}
            className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Check Another Resume
          </Button>
        </motion.div>
      )}
    </div>
  );
}
