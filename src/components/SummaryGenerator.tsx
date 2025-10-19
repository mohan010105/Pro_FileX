import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, RefreshCw, Edit2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface SummaryGeneratorProps {
  formData: {
    fullName: string;
    skills: string;
    experience: string;
    education: string;
  };
  onSummaryGenerated: (summary: string) => void;
}

export default function SummaryGenerator({
  formData,
  onSummaryGenerated,
}: SummaryGeneratorProps) {
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState("");
  const [isEditing, setIsEditing] = useState(false);

  const generateSummary = async () => {
    if (!formData.fullName) {
      toast.error("Please enter your name first");
      return;
    }

    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke("generate-summary", {
        body: {
          name: formData.fullName,
          skills: formData.skills,
          experience: formData.experience,
          education: formData.education,
        },
      });

      if (error) throw error;

      setSummary(data.summary);
      onSummaryGenerated(data.summary);
      setIsEditing(false);
      toast.success("Summary generated!");
    } catch (error: any) {
      console.error("Summary generation error:", error);
      toast.error(error.message || "Failed to generate summary");
    } finally {
      setLoading(false);
    }
  };

  const handleEditComplete = () => {
    onSummaryGenerated(summary);
    setIsEditing(false);
    toast.success("Summary updated!");
  };

  return (
    <div className="glass-card p-6 rounded-2xl space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gradient">
          AI Professional Summary
        </h3>
        {summary && !isEditing && (
          <Button
            onClick={() => setIsEditing(true)}
            variant="ghost"
            size="sm"
          >
            <Edit2 className="w-4 h-4 mr-2" />
            Edit
          </Button>
        )}
      </div>

      <p className="text-sm text-muted-foreground">
        Let AI craft a compelling professional summary based on your details
      </p>

      {!summary && !loading && (
        <Button
          onClick={generateSummary}
          className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90"
          disabled={loading}
        >
          <Sparkles className="w-4 h-4 mr-2" />
          Generate with AI
        </Button>
      )}

      {loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center justify-center py-8"
        >
          <div className="flex flex-col items-center gap-3">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
            <p className="text-sm text-muted-foreground">Generating summary...</p>
          </div>
        </motion.div>
      )}

      {summary && !loading && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          {isEditing ? (
            <>
              <Textarea
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                className="bg-background/50 min-h-[120px]"
              />
              <div className="flex gap-2">
                <Button
                  onClick={handleEditComplete}
                  className="flex-1 bg-gradient-to-r from-primary to-secondary hover:opacity-90"
                >
                  Save Changes
                </Button>
                <Button
                  onClick={() => {
                    setSummary("");
                    setIsEditing(false);
                  }}
                  variant="outline"
                  className="flex-1"
                >
                  Cancel
                </Button>
              </div>
            </>
          ) : (
            <>
              <div className="p-4 rounded-xl bg-background/50 border border-primary/20">
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  className="text-sm leading-relaxed"
                >
                  {summary}
                </motion.p>
              </div>
              <Button
                onClick={generateSummary}
                variant="outline"
                className="w-full"
                disabled={loading}
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Regenerate
              </Button>
            </>
          )}
        </motion.div>
      )}
    </div>
  );
}
