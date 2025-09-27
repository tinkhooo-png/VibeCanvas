import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { BarChart3, TrendingUp, Users, Eye, Lock, LogOut, Home, Settings, Mail, User, Calendar, UserCheck } from "lucide-react";
import { Link } from "wouter";
import { ThemeToggle } from "@/components/theme-toggle";
import { useAdminAuth } from "@/hooks/use-admin-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { User as UserType } from "@shared/schema";

interface SelectionStat {
  category: string;
  optionId: string;
  title: string;
  count: number;
}

interface ProjectStat {
  projectDescription: string;
  selectionCount: number;
  createdAt: string;
}

interface SessionStats {
  totalSessions: number;
  completedWizards: number;
  recentSessions: Array<{
    id: number;
    visitedAt: string;
    userAgent: string | null;
    completedWizard: string;
  }>;
}

interface AdminStats {
  selections: SelectionStat[];
  projects: ProjectStat[];
  sessions: SessionStats;
}

interface AdminUsers {
  users: UserType[];
}

export default function AdminStats() {
  const [password, setPassword] = useState("");
  const { isAdmin, isLoading: authLoading, login, logout, loginError, isLoggingIn } = useAdminAuth();
  
  const { data: adminStats, isLoading, error } = useQuery<AdminStats>({
    queryKey: ["/api/analytics/stats"],
    enabled: isAdmin, // Only fetch stats if admin is authenticated
  });
  
  const { data: adminUsers, isLoading: usersLoading } = useQuery<UserType[]>({
    queryKey: ["/api/analytics/users"],
    enabled: isAdmin, // Only fetch users if admin is authenticated
  });
  
  const stats = adminStats?.selections || [];
  
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(password);
      setPassword("");
    } catch (error) {
      // Error is handled by the hook
    }
  };
  
  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const totalSelections = stats?.reduce((sum, stat) => sum + stat.count, 0) || 0;

  const categoryGroups = stats?.reduce((groups, stat) => {
    if (!groups[stat.category]) {
      groups[stat.category] = [];
    }
    groups[stat.category].push(stat);
    return groups;
  }, {} as Record<string, SelectionStat[]>) || {};

  const topSelections = stats?.slice(0, 10) || [];

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-sunset-50 via-white to-gold-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center">
        <motion.div
          className="text-2xl font-bold text-gray-600 dark:text-white"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          인증 확인 중...
        </motion.div>
      </div>
    );
  }
  
  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-sunset-50 via-white to-gold-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center">
        <ThemeToggle />
        <motion.div
          className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-200 dark:border-gray-700 w-full max-w-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-center mb-6">
            <div className="p-4 bg-sunset-100 dark:bg-sunset-900/30 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <Lock className="w-8 h-8 text-sunset-600 dark:text-sunset-400" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              관리자 로그인
            </h1>
            <p className="text-gray-600 dark:text-gray-300">
              통계 대시보드에 접근하려면 관리자 비밀번호를 입력하세요
            </p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <Input
                type="password"
                placeholder="관리자 비밀번호"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full"
                data-testid="admin-password-input"
              />
            </div>
            
            {loginError && (
              <motion.div
                className="text-red-500 text-sm text-center p-2 bg-red-50 dark:bg-red-900/20 rounded"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {(loginError as any).message || "로그인에 실패했습니다"}
              </motion.div>
            )}
            
            <Button
              type="submit"
              className="w-full bg-sunset-500 hover:bg-sunset-600 text-white"
              disabled={isLoggingIn || !password.trim()}
              data-testid="admin-login-button"
            >
              {isLoggingIn ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                >
                  ⏳
                </motion.div>
              ) : (
                "로그인"
              )}
            </Button>
          </form>
        </motion.div>
      </div>
    );
  }
  
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-sunset-50 via-white to-gold-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center">
        <motion.div
          className="text-2xl font-bold text-gray-600 dark:text-white"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          통계 로딩 중...
        </motion.div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-sunset-50 via-white to-gold-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-xl mb-4">통계를 불러오는 중 오류가 발생했습니다</div>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-sunset-500 text-white rounded-lg hover:bg-sunset-600 transition-colors"
          >
            다시 시도
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sunset-50 via-white to-gold-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <ThemeToggle />
      
      {/* Header */}
      <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 sm:px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                관리자 통계 대시보드
              </h1>
              <p className="text-gray-600 dark:text-gray-300 mt-2">
                사용자들의 디자인 선택 패턴을 분석해보세요
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <motion.div
                className="flex items-center space-x-2 text-sunset-600 dark:text-sunset-400"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <BarChart3 className="w-8 h-8" />
                <span className="text-sm font-medium">실시간 분석</span>
              </motion.div>
              <Link href="/">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex items-center space-x-2"
                  data-testid="home-button"
                >
                  <Home className="w-4 h-4" />
                  <span>홈으로</span>
                </Button>
              </Link>
              <Button
                onClick={handleLogout}
                variant="outline"
                size="sm"
                className="flex items-center space-x-2"
                data-testid="admin-logout-button"
              >
                <LogOut className="w-4 h-4" />
                <span>로그아웃</span>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 py-8">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-200 dark:border-gray-700"
            whileHover={{ y: -5 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 dark:text-gray-300 text-sm font-medium">총 선택 수</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">{totalSelections}</p>
              </div>
              <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-full">
                <BarChart3 className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
          </motion.div>

          <motion.div
            className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-200 dark:border-gray-700"
            whileHover={{ y: -5 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 dark:text-gray-300 text-sm font-medium">가입 사용자</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">{adminUsers?.length || 0}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">구글 로그인</p>
              </div>
              <div className="p-3 bg-emerald-100 dark:bg-emerald-900/30 rounded-full">
                <UserCheck className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
              </div>
            </div>
          </motion.div>

          <motion.div
            className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-200 dark:border-gray-700"
            whileHover={{ y: -5 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 dark:text-gray-300 text-sm font-medium">카테고리 수</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">{Object.keys(categoryGroups).length}</p>
              </div>
              <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-full">
                <TrendingUp className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
            </div>
          </motion.div>

          <motion.div
            className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-200 dark:border-gray-700"
            whileHover={{ y: -5 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 dark:text-gray-300 text-sm font-medium">생성된 프로젝트</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">{adminStats?.projects.length || 0}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">사용자 맞춤 디자인</p>
              </div>
              <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-full">
                <Eye className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
          </motion.div>

          <motion.div
            className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-200 dark:border-gray-700"
            whileHover={{ y: -5 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 dark:text-gray-300 text-sm font-medium">총 세션</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">{adminStats?.sessions.totalSessions || 0}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">완료: {adminStats?.sessions.completedWizards || 0}회</p>
              </div>
              <div className="p-3 bg-indigo-100 dark:bg-indigo-900/30 rounded-full">
                <Users className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Top 10 Most Popular Selections */}
        <motion.div
          className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-200 dark:border-gray-700 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
            <TrendingUp className="w-6 h-6 mr-2 text-sunset-600 dark:text-sunset-400" />
            인기 선택지 TOP 10
          </h2>
          <div className="space-y-4">
            {topSelections.map((stat, index) => (
              <motion.div
                key={`${stat.category}-${stat.optionId}`}
                className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-center space-x-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${
                    index === 0 ? 'bg-gold-500' : 
                    index === 1 ? 'bg-gray-400' : 
                    index === 2 ? 'bg-amber-600' : 'bg-sunset-500'
                  }`}>
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900 dark:text-white">{stat.title}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{stat.category}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="text-right">
                    <p className="font-bold text-gray-900 dark:text-white">{stat.count}회</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {((stat.count / totalSelections) * 100).toFixed(1)}%
                    </p>
                  </div>
                  <div
                    className="w-2 bg-sunset-500 rounded-full"
                    style={{ height: `${Math.max(4, (stat.count / topSelections[0].count) * 40)}px` }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Recent Projects */}
        <motion.div
          className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-200 dark:border-gray-700 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
            <Eye className="w-6 h-6 mr-2 text-sunset-600 dark:text-sunset-400" />
            최근 생성된 프로젝트
          </h2>
          <div className="space-y-4">
            {adminStats?.projects.slice(0, 10).map((project, index) => (
              <motion.div
                key={index}
                className="flex items-start justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900 dark:text-white mb-1">
                    "{project.projectDescription}"
                  </h3>
                  <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                    <span>선택지 {project.selectionCount}개</span>
                    <span>{new Date(project.createdAt).toLocaleString('ko-KR')}</span>
                  </div>
                </div>
              </motion.div>
            ))}
            {(!adminStats?.projects || adminStats.projects.length === 0) && (
              <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                아직 생성된 프로젝트가 없습니다
              </div>
            )}
          </div>
        </motion.div>

        {/* Registered Users */}
        <motion.div
          className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-200 dark:border-gray-700 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
            <UserCheck className="w-6 h-6 mr-2 text-sunset-600 dark:text-sunset-400" />
            가입한 사용자 목록
          </h2>
          <div className="space-y-4">
            {adminUsers?.map((user, index) => (
              <motion.div
                key={user.id}
                className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    {user.profileImageUrl ? (
                      <img
                        src={user.profileImageUrl}
                        alt={`${user.firstName} ${user.lastName}`}
                        className="w-10 h-10 rounded-full border-2 border-gray-200 dark:border-gray-600"
                      />
                    ) : (
                      <div className="w-10 h-10 bg-sunset-100 dark:bg-sunset-900/30 rounded-full flex items-center justify-center">
                        <User className="w-5 h-5 text-sunset-600 dark:text-sunset-400" />
                      </div>
                    )}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="font-medium text-gray-900 dark:text-white">
                        {user.firstName && user.lastName ? `${user.firstName} ${user.lastName}` : '이름 없음'}
                      </h3>
                      {user.email && (
                        <div className="flex items-center space-x-1 text-sm text-gray-500 dark:text-gray-400">
                          <Mail className="w-3 h-3" />
                          <span>{user.email}</span>
                        </div>
                      )}
                    </div>
                    <div className="flex items-center space-x-4 text-xs text-gray-500 dark:text-gray-400 mt-1">
                      {user.createdAt && (
                        <div className="flex items-center space-x-1">
                          <Calendar className="w-3 h-3" />
                          <span>가입일: {new Date(user.createdAt).toLocaleDateString('ko-KR')}</span>
                        </div>
                      )}
                      <span>ID: {user.id.slice(0, 8)}...</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
            {usersLoading && (
              <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                사용자 정보를 불러오는 중...
              </div>
            )}
            {(!adminUsers || adminUsers.length === 0) && !usersLoading && (
              <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                아직 가입한 사용자가 없습니다
              </div>
            )}
          </div>
        </motion.div>

        {/* Recent Sessions */}
        <motion.div
          className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-200 dark:border-gray-700 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
            <Users className="w-6 h-6 mr-2 text-sunset-600 dark:text-sunset-400" />
            최근 세션 활동
          </h2>
          <div className="space-y-3">
            {adminStats?.sessions.recentSessions.map((session, index) => (
              <motion.div
                key={session.id}
                className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.02 }}
              >
                <div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">
                    {new Date(session.visitedAt).toLocaleString('ko-KR')}
                  </div>
                  {session.userAgent && (
                    <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      {session.userAgent.slice(0, 60)}...
                    </div>
                  )}
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    session.completedWizard === "true" 
                      ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' 
                      : 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
                  }`}>
                    {session.completedWizard === "true" ? "완료" : "진행중"}
                  </span>
                </div>
              </motion.div>
            ))}
            {(!adminStats?.sessions.recentSessions || adminStats.sessions.recentSessions.length === 0) && (
              <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                최근 세션이 없습니다
              </div>
            )}
          </div>
        </motion.div>

        {/* Category Breakdown */}
        <motion.div
          className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-200 dark:border-gray-700"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
            <BarChart3 className="w-6 h-6 mr-2 text-sunset-600 dark:text-sunset-400" />
            카테고리별 선택 분포
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {Object.entries(categoryGroups).map(([category, categoryStats], index) => {
              const categoryTotal = categoryStats.reduce((sum, stat) => sum + stat.count, 0);
              return (
                <motion.div
                  key={category}
                  className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-3">{category}</h3>
                  <div className="space-y-2">
                    {categoryStats.sort((a, b) => b.count - a.count).slice(0, 5).map((stat) => (
                      <div key={stat.optionId} className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-300 truncate max-w-[200px]">
                          {stat.title}
                        </span>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm font-medium text-gray-900 dark:text-white">
                            {stat.count}
                          </span>
                          <div className="w-16 h-2 bg-gray-200 dark:bg-gray-600 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-sunset-500 transition-all duration-500"
                              style={{ width: `${(stat.count / categoryTotal) * 100}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-600">
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      총 {categoryTotal}번의 선택이 이루어졌습니다
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}