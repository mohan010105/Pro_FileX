import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff } from "lucide-react";
import { Input } from "@/components/ui/input";

interface PasswordFieldProps {
  id?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  required?: boolean;
  showStrength?: boolean;
}

export default function PasswordField({
  id = "password",
  value,
  onChange,
  placeholder = "••••••••",
  required = false,
  showStrength = false,
}: PasswordFieldProps) {
  const [show, setShow] = useState(false);

  const getPasswordStrength = (password: string) => {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    return strength;
  };

  const strength = getPasswordStrength(value);
  const strengthColors = ["bg-red-500", "bg-orange-500", "bg-yellow-500", "bg-green-500"];
  const strengthLabels = ["Weak", "Fair", "Good", "Strong"];

  return (
    <div className="space-y-2">
      <div className="relative">
        <Input
          id={id}
          type={show ? "text" : "password"}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          className="bg-background/50 pr-12"
        />
        <motion.button
          type="button"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
          whileTap={{ scale: 0.9 }}
          onClick={() => setShow(!show)}
          aria-label={show ? "Hide password" : "Show password"}
        >
          <motion.div
            initial={false}
            animate={{ rotate: show ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            {show ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </motion.div>
        </motion.button>
      </div>
      
      {showStrength && value && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-2"
        >
          <div className="flex gap-1">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className={`h-1 flex-1 rounded-full transition-all ${
                  i < strength ? strengthColors[strength - 1] : "bg-muted"
                }`}
              />
            ))}
          </div>
          {strength > 0 && (
            <p className="text-xs text-muted-foreground">
              Password strength: <span className="font-medium">{strengthLabels[strength - 1]}</span>
            </p>
          )}
        </motion.div>
      )}
    </div>
  );
}
