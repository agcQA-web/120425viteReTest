import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BookOpen, TrendingUp, Users, Award } from "lucide-react";

interface DeepDiveProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  badge?: string;
  stats?: {
    learners?: number;
    level?: string;
    hasCertificate?: boolean;
  };
  learningPoints?: string[];
  variant?: "default" | "compact";
  onStart?: () => void;
  onPreview?: () => void;
}

export function DeepDive({
  title,
  description,
  icon,
  badge,
  stats,
  learningPoints,
  variant = "default",
  onStart,
  onPreview,
}: DeepDiveProps) {
  if (variant === "compact") {
    return (
      <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
            {icon || <BookOpen className="w-6 h-6 text-white" />}
          </div>
          <div className="flex-1">
            <h3 className="font-bold mb-1">{title}</h3>
            <p className="text-sm text-gray-600 mb-3">{description}</p>
            {stats && (
              <div className="flex items-center gap-4 text-xs text-gray-500">
                {stats.learners && <span>{stats.learners.toLocaleString()} learners</span>}
                {stats.level && <span>{stats.level}</span>}
              </div>
            )}
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-8 shadow-lg">
      <div className="flex items-start gap-6">
        <div className="flex-shrink-0">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
            {icon || <BookOpen className="w-8 h-8 text-white" />}
          </div>
        </div>
        
        <div className="flex-1 space-y-4">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2">{title}</h2>
              <p className="text-gray-600">{description}</p>
            </div>
            {badge && <Badge variant="secondary">{badge}</Badge>}
          </div>

          {stats && (
            <div className="flex gap-6 text-sm text-gray-600">
              {stats.learners && (
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  <span>{stats.learners.toLocaleString()} learners</span>
                </div>
              )}
              {stats.level && (
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4" />
                  <span>{stats.level}</span>
                </div>
              )}
              {stats.hasCertificate && (
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4" />
                  <span>Certificate</span>
                </div>
              )}
            </div>
          )}

          {learningPoints && learningPoints.length > 0 && (
            <div className="pt-4 border-t">
              <h3 className="font-semibold mb-3">What you'll learn:</h3>
              <ul className="space-y-2 text-gray-700">
                {learningPoints.map((point, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex gap-3 pt-4">
            <Button size="lg" onClick={onStart}>
              Start Learning
            </Button>
            <Button variant="outline" size="lg" onClick={onPreview}>
              Preview
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
