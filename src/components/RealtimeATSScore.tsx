import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";

interface ATSScoreProps {
  formData: {
    fullName: string;
    email: string;
    phone: string;
    summary: string;
    experience: string;
    education: string;
    skills: string;
  };
}

export default function RealtimeATSScore({ formData }: ATSScoreProps) {
  const [score, setScore] = useState(0);
  const [breakdown, setBreakdown] = useState({
    contactInfo: 0,
    summary: 0,
    experience: 0,
    education: 0,
    skills: 0,
  });

  useEffect(() => {
    // Calculate real-time ATS score based on form completion
    let totalScore = 0;
    const newBreakdown = {
      contactInfo: 0,
      summary: 0,
      experience: 0,
      education: 0,
      skills: 0,
    };

    // Contact Info (30 points max)
    if (formData.fullName) newBreakdown.contactInfo += 10;
    if (formData.email) newBreakdown.contactInfo += 10;
    if (formData.phone) newBreakdown.contactInfo += 10;

    // Summary (15 points max)
    if (formData.summary) {
      const words = formData.summary.trim().split(/\s+/).length;
      newBreakdown.summary = Math.min(15, Math.floor(words / 5));
    }

    // Experience (25 points max)
    if (formData.experience) {
      const words = formData.experience.trim().split(/\s+/).length;
      newBreakdown.experience = Math.min(25, Math.floor(words / 8));
    }

    // Education (5 points max)
    if (formData.education) {
      newBreakdown.education = Math.min(5, formData.education.length / 20);
    }

    // Skills (15 points max)
    if (formData.skills) {
      const skillCount = formData.skills.split(',').filter(s => s.trim()).length;
      newBreakdown.skills = Math.min(15, skillCount * 2);
    }

    totalScore = Object.values(newBreakdown).reduce((a, b) => a + b, 0);

    setScore(Math.round(totalScore));
    setBreakdown(newBreakdown);
  }, [formData]);

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-500";
    if (score >= 60) return "text-yellow-500";
    return "text-red-500";
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return "Excellent";
    if (score >= 60) return "Needs Work";
    return "Needs Work";
  };

  return (
    <div className="glass-card p-6 rounded-2xl space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-primary" />
          ATS Score
        </h3>
        <span className="text-xs px-2 py-1 bg-primary/20 text-primary rounded-full">
          Real-time
        </span>
      </div>

      <div className="flex items-center justify-center">
        <div className="relative inline-flex items-center justify-center">
          <svg className="w-32 h-32 transform -rotate-90">
            <circle
              cx="64"
              cy="64"
              r="56"
              stroke="currentColor"
              strokeWidth="8"
              fill="none"
              className="text-muted"
            />
            <motion.circle
              cx="64"
              cy="64"
              r="56"
              stroke="currentColor"
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
              className={getScoreColor(score)}
              initial={{ strokeDasharray: "0 352" }}
              animate={{
                strokeDasharray: `${(score / 100) * 352} 352`,
              }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
          </svg>
          <div className="absolute">
            <motion.p
              key={score}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className={`text-3xl font-bold ${getScoreColor(score)}`}
            >
              {score}
            </motion.p>
            <p className="text-xs text-center text-muted-foreground">
              out of 100
            </p>
          </div>
        </div>
      </div>

      <div className="text-center">
        <p className="text-sm font-medium text-muted-foreground">
          {getScoreLabel(score)}
        </p>
      </div>

      <div className="space-y-2">
        <h4 className="text-sm font-semibold">Score Breakdown</h4>
        {Object.entries(breakdown).map(([key, value]) => (
          <div key={key} className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="capitalize">
                {key.replace(/([A-Z])/g, " $1").trim()}
              </span>
              <span className="font-medium">
                {value}/{key === "contactInfo" ? 30 : key === "experience" ? 25 : key === "summary" || key === "skills" ? 15 : 5}
              </span>
            </div>
            <div className="w-full bg-muted rounded-full h-1.5">
              <motion.div
                className="bg-gradient-to-r from-primary to-secondary h-1.5 rounded-full"
                initial={{ width: 0 }}
                animate={{
                  width: `${
                    (value /
                      (key === "contactInfo" ? 30 : key === "experience" ? 25 : key === "summary" || key === "skills" ? 15 : 5)) *
                    100
                  }%`,
                }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 p-3 bg-primary/10 rounded-xl">
        <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
          <span className="text-primary">💡</span> Optimization Tips
        </h4>
        <ul className="text-xs space-y-1 text-muted-foreground">
          {breakdown.contactInfo < 30 && (
            <li>• Add your contact information and professional summary</li>
          )}
          {breakdown.summary < 10 && (
            <li>• Add at least 5 relevant skills to improve your score</li>
          )}
          {breakdown.experience < 20 && (
            <li>• Add work experience with measurable achievements</li>
          )}
          {breakdown.skills < 10 && (
            <li>• Use AI to generate a professional summary</li>
          )}
        </ul>
      </div>
    </div>
  );
}
