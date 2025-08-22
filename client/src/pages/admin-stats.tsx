import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { BarChart3, TrendingUp, Users, Eye } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

interface SelectionStat {
  category: string;
  optionId: string;
  title: string;
  count: number;
}

export default function AdminStats() {
  const { data: stats, isLoading, error } = useQuery<SelectionStat[]>({
    queryKey: ["/api/analytics/stats"],
  });

  const totalSelections = stats?.reduce((sum, stat) => sum + stat.count, 0) || 0;

  const categoryGroups = stats?.reduce((groups, stat) => {
    if (!groups[stat.category]) {
      groups[stat.category] = [];
    }
    groups[stat.category].push(stat);
    return groups;
  }, {} as Record<string, SelectionStat[]>) || {};

  const topSelections = stats?.slice(0, 10) || [];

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
            <motion.div
              className="flex items-center space-x-2 text-sunset-600 dark:text-sunset-400"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <BarChart3 className="w-8 h-8" />
              <span className="text-sm font-medium">실시간 분석</span>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 py-8">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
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
                <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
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
                <p className="text-gray-600 dark:text-gray-300 text-sm font-medium">인기 선택지</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">{topSelections[0]?.count || 0}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{topSelections[0]?.title || "데이터 없음"}</p>
              </div>
              <div className="p-3 bg-sunset-100 dark:bg-sunset-900/30 rounded-full">
                <Eye className="w-6 h-6 text-sunset-600 dark:text-sunset-400" />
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

        {/* Category Breakdown */}
        <motion.div
          className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-200 dark:border-gray-700"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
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