import { useState, useEffect } from "react";
import { Star, Send, MessageCircle, User as UserIcon, Mail, LogIn } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { Footer } from "@/components/footer";
import type { GuestbookEntry, InsertGuestbook, User } from "@shared/schema";

export function Guestbook() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [feedback, setFeedback] = useState("");
  const [rating, setRating] = useState(0);
  const [hoveredStar, setHoveredStar] = useState(0);
  const { toast } = useToast();
  const { user, isAuthenticated } = useAuth();

  // Auto-fill user info if logged in
  useEffect(() => {
    if (isAuthenticated && user) {
      const displayName = user.firstName && user.lastName 
        ? `${user.firstName} ${user.lastName}`.trim()
        : user.firstName || user.lastName || '';
      
      if (displayName) setName(displayName);
      if (user.email) setEmail(user.email);
    }
  }, [isAuthenticated, user]);

  // Fetch guestbook entries
  const { data: entries = [], isLoading } = useQuery<GuestbookEntry[]>({
    queryKey: ["/api/guestbook"],
  });

  // Create guestbook entry mutation
  const createEntryMutation = useMutation({
    mutationFn: async (entry: InsertGuestbook) => {
      const response = await fetch("/api/guestbook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(entry),
      });
      if (!response.ok) throw new Error("방명록 작성에 실패했습니다");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/guestbook"] });
      setName("");
      setEmail("");
      setFeedback("");
      setRating(0);
      toast({
        title: "방명록 작성 완료!",
        description: "소중한 피드백을 남겨주셔서 감사합니다.",
      });
    },
    onError: () => {
      toast({
        title: "오류 발생",
        description: "방명록 작성 중 오류가 발생했습니다. 다시 시도해주세요.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim() || !feedback.trim() || rating === 0) {
      toast({
        title: "입력 확인",
        description: "이름, 피드백, 별점을 모두 입력해주세요.",
        variant: "destructive",
      });
      return;
    }

    createEntryMutation.mutate({
      name: name.trim(),
      email: email.trim() || undefined,
      feedback: feedback.trim(),
      rating,
    });
  };

  const renderStars = (currentRating: number, interactive = false) => {
    return Array.from({ length: 5 }, (_, index) => {
      const starIndex = index + 1;
      const isFilled = interactive 
        ? starIndex <= (hoveredStar || rating)
        : starIndex <= currentRating;
      
      return (
        <button
          key={index}
          type={interactive ? "button" : undefined}
          disabled={!interactive}
          onClick={interactive ? () => setRating(starIndex) : undefined}
          onMouseEnter={interactive ? () => setHoveredStar(starIndex) : undefined}
          onMouseLeave={interactive ? () => setHoveredStar(0) : undefined}
          className={`${interactive ? 'cursor-pointer hover:scale-110' : 'cursor-default'} transition-transform`}
        >
          <Star
            className={`w-5 h-5 ${
              isFilled
                ? "text-yellow-400 fill-yellow-400"
                : "text-gray-300 dark:text-gray-600"
            }`}
          />
        </button>
      );
    });
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-6 space-y-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <MessageCircle className="w-5 h-5 text-purple-600 dark:text-purple-400" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            서비스 피드백
          </h3>
        </div>
        {!isAuthenticated && (
          <Button
            onClick={() => window.location.href = '/api/login'}
            variant="outline"
            size="sm"
            className="text-xs"
            data-testid="button-login"
          >
            <LogIn className="w-3 h-3 mr-1" />
            로그인
          </Button>
        )}
        {isAuthenticated && user && (
          <div className="flex items-center space-x-2 text-xs text-gray-600 dark:text-gray-400">
            {user.profileImageUrl && (
              <img
                src={user.profileImageUrl}
                alt="Profile"
                className="w-6 h-6 rounded-full object-cover"
              />
            )}
            <span>
              {user.firstName && user.lastName 
                ? `${user.firstName} ${user.lastName}`
                : user.email}
            </span>
            <Button
              onClick={() => window.location.href = '/api/logout'}
              variant="ghost"
              size="sm"
              className="text-xs h-6 px-2"
              data-testid="button-logout"
            >
              로그아웃
            </Button>
          </div>
        )}
      </div>
      
      <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
        VIBE CANVAS 서비스는 어떠셨나요? 여러분의 소중한 의견을 들려주세요!
      </p>

      {/* Feedback Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="name" className="text-sm font-medium text-gray-700 dark:text-gray-300">
              이름 *
            </Label>
            <div className="mt-1 relative">
              <UserIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="이름을 입력하세요"
                className="pl-10"
                data-testid="input-guestbook-name"
              />
            </div>
          </div>
          
          <div>
            <Label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-300">
              이메일 (선택)
            </Label>
            <div className="mt-1 relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="이메일을 입력하세요"
                className="pl-10"
                data-testid="input-guestbook-email"
              />
            </div>
          </div>
        </div>

        <div>
          <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            서비스 만족도 *
          </Label>
          <div className="flex items-center space-x-1 mt-2">
            {renderStars(rating, true)}
          </div>
        </div>

        <div>
          <Label htmlFor="feedback" className="text-sm font-medium text-gray-700 dark:text-gray-300">
            피드백 *
          </Label>
          <Textarea
            id="feedback"
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            placeholder="VIBE CANVAS 서비스에 대한 솔직한 의견을 들려주세요..."
            className="mt-1 min-h-20"
            data-testid="textarea-guestbook-feedback"
          />
        </div>

        <Button
          type="submit"
          disabled={createEntryMutation.isPending}
          className="w-full sm:w-auto bg-purple-600 hover:bg-purple-700 text-white"
          data-testid="button-submit-feedback"
        >
          <Send className="w-4 h-4 mr-2" />
          {createEntryMutation.isPending ? "전송 중..." : "피드백 보내기"}
        </Button>
      </form>

      {/* Existing Entries */}
      <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
        <h4 className="text-md font-medium text-gray-900 dark:text-white mb-4">
          다른 사용자들의 피드백
        </h4>
        
        {isLoading ? (
          <div className="text-center py-8 text-gray-500">
            피드백을 불러오는 중...
          </div>
        ) : entries.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            아직 등록된 피드백이 없습니다. 첫 번째 피드백을 남겨보세요!
          </div>
        ) : (
          <div className="space-y-4 max-h-64 overflow-y-auto">
            {entries.map((entry) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <span className="font-medium text-gray-900 dark:text-white text-sm">
                      {entry.name}
                    </span>
                    <div className="flex items-center space-x-1">
                      {renderStars(entry.rating)}
                    </div>
                  </div>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {new Date(entry.createdAt).toLocaleDateString('ko-KR')}
                  </span>
                </div>
                <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                  {entry.feedback}
                </p>
              </motion.div>
            ))}
          </div>
        )}
      </div>
      
      {/* Footer */}
      <Footer />
    </div>
  );
}