import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import Navigation from "@/components/Navigation";
import { Download, Plus, Trash2 } from "lucide-react";
import SummaryGenerator from "@/components/SummaryGenerator";
import RealtimeATSScore from "@/components/RealtimeATSScore";
import SkillsAutocomplete from "@/components/SkillsAutocomplete";

interface ExperienceEntry {
  id: string;
  company: string;
  position: string;
  duration: string;
  description: string;
}

interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  duration: string;
}

const Builder = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    summary: "",
  });
  const [experiences, setExperiences] = useState<ExperienceEntry[]>([
    { id: "1", company: "", position: "", duration: "", description: "" },
  ]);
  const [education, setEducation] = useState<EducationEntry[]>([
    { id: "1", institution: "", degree: "", duration: "" },
  ]);
  const [skills, setSkills] = useState<string[]>([]);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        navigate("/signin");
      }
    });
  }, [navigate]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const addExperience = () => {
    setExperiences([
      ...experiences,
      { id: Date.now().toString(), company: "", position: "", duration: "", description: "" },
    ]);
  };

  const removeExperience = (id: string) => {
    if (experiences.length > 1) {
      setExperiences(experiences.filter((exp) => exp.id !== id));
    }
  };

  const updateExperience = (id: string, field: keyof ExperienceEntry, value: string) => {
    setExperiences(
      experiences.map((exp) => (exp.id === id ? { ...exp, [field]: value } : exp))
    );
  };

  const addEducation = () => {
    setEducation([
      ...education,
      { id: Date.now().toString(), institution: "", degree: "", duration: "" },
    ]);
  };

  const removeEducation = (id: string) => {
    if (education.length > 1) {
      setEducation(education.filter((edu) => edu.id !== id));
    }
  };

  const updateEducation = (id: string, field: keyof EducationEntry, value: string) => {
    setEducation(
      education.map((edu) => (edu.id === id ? { ...edu, [field]: value } : edu))
    );
  };

  const handleGenerate = async () => {
    if (!formData.fullName || !formData.email) {
      toast.error("Please fill in at least your name and email");
      return;
    }

    setLoading(true);
    
    // Simulate resume generation
    setTimeout(() => {
      toast.success("Resume generated successfully!");
      setShowPreview(true);
      setLoading(false);
    }, 2000);
  };

  const handleDownload = (format: "pdf" | "docx") => {
    toast.success(`Downloading resume as ${format.toUpperCase()}...`);
    // TODO: Implement actual download logic
  };

  const getFormDataForATS = () => {
    return {
      ...formData,
      experience: experiences.map(e => `${e.position} at ${e.company} (${e.duration})\n${e.description}`).join("\n\n"),
      education: education.map(e => `${e.degree} from ${e.institution} (${e.duration})`).join("\n"),
      skills: skills.join(", "),
    };
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <div className="container mx-auto px-6 pt-32 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-7xl mx-auto"
        >
          <h1 className="text-4xl font-bold mb-2 text-gradient">
            Resume Builder
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            Fill in your details to create an ATS-friendly resume
          </p>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <SummaryGenerator
                formData={getFormDataForATS()}
                onSummaryGenerated={(summary) =>
                  setFormData({ ...formData, summary })
                }
              />

              <div className="glass-card p-8 rounded-2xl space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name *</Label>
                <Input
                  id="fullName"
                  name="fullName"
                  placeholder="John Doe"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="bg-background/50"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="bg-background/50"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  name="phone"
                  placeholder="+1 (555) 123-4567"
                  value={formData.phone}
                  onChange={handleChange}
                  className="bg-background/50"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="summary">Professional Summary</Label>
              <Textarea
                id="summary"
                name="summary"
                placeholder="Brief overview of your professional background and goals..."
                value={formData.summary}
                onChange={handleChange}
                className="bg-background/50 min-h-[100px]"
              />
            </div>

                {/* Work Experience */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <Label>Work Experience</Label>
                    <Button
                      type="button"
                      onClick={addExperience}
                      size="sm"
                      variant="outline"
                    >
                      <Plus className="w-4 h-4 mr-1" />
                      Add Experience
                    </Button>
                  </div>
                  {experiences.map((exp, index) => (
                    <div key={exp.id} className="p-4 border border-border rounded-xl space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">Experience {index + 1}</span>
                        {experiences.length > 1 && (
                          <Button
                            type="button"
                            onClick={() => removeExperience(exp.id)}
                            size="sm"
                            variant="ghost"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
                      <div className="grid md:grid-cols-2 gap-3">
                        <Input
                          placeholder="Company"
                          value={exp.company}
                          onChange={(e) => updateExperience(exp.id, "company", e.target.value)}
                          className="bg-background/50"
                        />
                        <Input
                          placeholder="Position"
                          value={exp.position}
                          onChange={(e) => updateExperience(exp.id, "position", e.target.value)}
                          className="bg-background/50"
                        />
                      </div>
                      <Input
                        placeholder="Duration (e.g., Jan 2020 - Dec 2022)"
                        value={exp.duration}
                        onChange={(e) => updateExperience(exp.id, "duration", e.target.value)}
                        className="bg-background/50"
                      />
                      <Textarea
                        placeholder="Key responsibilities and achievements..."
                        value={exp.description}
                        onChange={(e) => updateExperience(exp.id, "description", e.target.value)}
                        className="bg-background/50 min-h-[80px]"
                      />
                    </div>
                  ))}
                </div>

                {/* Education */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <Label>Education</Label>
                    <Button
                      type="button"
                      onClick={addEducation}
                      size="sm"
                      variant="outline"
                    >
                      <Plus className="w-4 h-4 mr-1" />
                      Add Education
                    </Button>
                  </div>
                  {education.map((edu, index) => (
                    <div key={edu.id} className="p-4 border border-border rounded-xl space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">Education {index + 1}</span>
                        {education.length > 1 && (
                          <Button
                            type="button"
                            onClick={() => removeEducation(edu.id)}
                            size="sm"
                            variant="ghost"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
                      <Input
                        placeholder="Institution"
                        value={edu.institution}
                        onChange={(e) => updateEducation(edu.id, "institution", e.target.value)}
                        className="bg-background/50"
                      />
                      <Input
                        placeholder="Degree"
                        value={edu.degree}
                        onChange={(e) => updateEducation(edu.id, "degree", e.target.value)}
                        className="bg-background/50"
                      />
                      <Input
                        placeholder="Duration (e.g., 2018 - 2022)"
                        value={edu.duration}
                        onChange={(e) => updateEducation(edu.id, "duration", e.target.value)}
                        className="bg-background/50"
                      />
                    </div>
                  ))}
                </div>

                {/* Skills */}
                <div className="space-y-2">
                  <Label>Skills</Label>
                  <SkillsAutocomplete skills={skills} onChange={setSkills} />
                </div>

                <div className="flex gap-4 pt-4">
                  <Button
                    onClick={handleGenerate}
                    disabled={loading}
                    className="flex-1 bg-gradient-to-r from-primary to-secondary hover:opacity-90"
                  >
                    {loading ? "Generating..." : "Generate Resume"}
                  </Button>
                </div>
              </div>

              {/* Resume Preview */}
              {showPreview && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="glass-card p-8 rounded-2xl"
                >
                  <h2 className="text-2xl font-bold mb-4">Resume Preview</h2>
                  <div className="bg-white text-black p-8 rounded-xl min-h-[600px]">
                    <h1 className="text-3xl font-bold mb-2">{formData.fullName}</h1>
                    <div className="text-sm mb-4">
                      {formData.email} | {formData.phone}
                    </div>
                    
                    {formData.summary && (
                      <div className="mb-6">
                        <h2 className="text-xl font-bold mb-2 text-blue-600">Professional Summary</h2>
                        <p className="text-sm">{formData.summary}</p>
                      </div>
                    )}

                    {experiences.some(e => e.company) && (
                      <div className="mb-6">
                        <h2 className="text-xl font-bold mb-2 text-blue-600">Work Experience</h2>
                        {experiences.map((exp) => exp.company && (
                          <div key={exp.id} className="mb-4">
                            <h3 className="font-bold">{exp.position}</h3>
                            <p className="text-sm italic">{exp.company} | {exp.duration}</p>
                            <p className="text-sm mt-1">{exp.description}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {education.some(e => e.institution) && (
                      <div className="mb-6">
                        <h2 className="text-xl font-bold mb-2 text-blue-600">Education</h2>
                        {education.map((edu) => edu.institution && (
                          <div key={edu.id} className="mb-2">
                            <h3 className="font-bold">{edu.degree}</h3>
                            <p className="text-sm italic">{edu.institution} | {edu.duration}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {skills.length > 0 && (
                      <div>
                        <h2 className="text-xl font-bold mb-2 text-blue-600">Skills</h2>
                        <p className="text-sm">{skills.join(" • ")}</p>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex gap-4 mt-6">
                    <Button
                      onClick={() => handleDownload("pdf")}
                      className="flex-1 bg-gradient-to-r from-primary to-secondary hover:opacity-90"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download as PDF
                    </Button>
                    <Button
                      onClick={() => handleDownload("docx")}
                      variant="outline"
                      className="flex-1"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download as DOCX
                    </Button>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Real-time ATS Score */}
            <div className="lg:col-span-1">
              <div className="sticky top-32">
                <RealtimeATSScore formData={getFormDataForATS()} />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Builder;