import { motion, AnimatePresence } from "framer-motion";
import { User, Mail, Github, Linkedin, ExternalLink, ShoppingCart, Star, MessageCircle, ThumbsUp, Play, Pause, Heart, Eye, Calendar, BarChart3, TrendingUp, Camera, Circle, Square, Triangle, Zap, Flower, Palette, Gem, Sparkles, ChevronLeft, ChevronRight, ChevronDown, Menu, MousePointer, ArrowUp, ArrowDown, ArrowUpRight, ArrowDownLeft, Grid, AlignJustify, Filter, Smartphone } from "lucide-react";
import { useState, useEffect } from "react";

interface SelectionPreviewProps {
  optionId: string;
  title: string;
}

// Store website preview component
function StorePreview() {
  const [currentProduct, setCurrentProduct] = useState(0);
  const products = ["스마트 워치", "무선 이어폰", "USB 허브", "키보드"];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentProduct((prev) => (prev + 1) % products.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full aspect-[4/3] sm:aspect-[4/3] sm:aspect-video bg-white dark:bg-gray-900 rounded-lg overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="bg-gray-50 dark:bg-gray-800 px-3 sm:px-3 sm:px-6 py-2 sm:py-2 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 sm:space-x-2 sm:space-x-3">
            <div className="w-4 h-4 sm:w-5 sm:h-5 bg-green-500 rounded-full flex items-center justify-center">
              <ShoppingCart className="w-2 h-2 sm:w-3 sm:h-3 text-white" />
            </div>
            <span className="text-xs sm:text-sm font-bold text-gray-800 dark:text-white">테크스토어</span>
          </div>
          <div className="flex items-center space-x-2 sm:space-x-3 sm:space-x-3 sm:space-x-6 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
            <span className="hover:text-green-500 cursor-pointer hidden sm:inline">상품</span>
            <span className="hover:text-green-500 cursor-pointer hidden sm:inline">카테고리</span>
            <span className="hover:text-green-500 cursor-pointer hidden sm:inline">세일</span>
            <div className="flex items-center space-x-1">
              <ShoppingCart className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="bg-red-500 text-white text-xs rounded-full px-1">3</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row h-[calc(100%-48px)]">
        {/* Left Side - Featured Product */}
        <div className="flex-1 flex flex-col justify-center px-3 sm:px-3 sm:px-6 py-2 sm:py-3 sm:py-4 bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentProduct}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-lg sm:text-xl font-bold text-gray-800 dark:text-white mb-1 sm:mb-2">{products[currentProduct]}</h1>
              <div className="flex items-center space-x-2 mb-2 sm:mb-3">
                <div className="flex space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-2 h-2 sm:w-3 sm:h-3 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-xs text-gray-600 dark:text-gray-300">(124 리뷰)</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center space-y-1 sm:space-y-0 sm:space-x-2 sm:space-x-3 mb-3 sm:mb-4">
                <span className="text-lg font-bold text-green-600">₩89,000</span>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-500 line-through">₩119,000</span>
                  <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded-full">25% 할인</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2 sm:space-x-3">
            <div className="px-3 sm:px-4 py-2 bg-green-500 text-white text-xs sm:text-sm rounded-lg cursor-pointer hover:bg-green-600 text-center">
              장바구니 담기
            </div>
            <div className="px-3 sm:px-4 py-2 border border-green-300 text-green-600 text-xs sm:text-sm rounded-lg cursor-pointer hover:bg-green-50 text-center">
              위시리스트
            </div>
          </div>
        </div>

        {/* Right Side - Products Grid */}
        <div className="flex-1 px-3 sm:px-4 py-2 sm:py-3 sm:py-4 bg-white dark:bg-gray-900">
          <h2 className="text-xs sm:text-sm font-semibold text-gray-800 dark:text-white mb-2 sm:mb-3">인기 상품</h2>
          <div className="grid grid-cols-2 gap-2 sm:gap-3 h-[calc(100%-24px)] sm:h-[calc(100%-32px)]">
            {products.map((product, i) => (
              <div key={i} className={`bg-gray-100 dark:bg-gray-700 rounded-md p-2 sm:p-3 cursor-pointer transition-all ${currentProduct === i ? 'ring-2 ring-green-500' : 'hover:bg-gray-200 dark:hover:bg-gray-600'}`}>
                <div className="aspect-square bg-gradient-to-br from-green-400 to-blue-400 opacity-20 rounded-md mb-1 sm:mb-2"></div>
                <h3 className="text-xs font-medium text-gray-800 dark:text-white truncate">{product}</h3>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-xs font-bold text-green-600">₩89,000</span>
                  <div className="flex items-center space-x-1">
                    <Star className="w-2 h-2 fill-yellow-400 text-yellow-400" />
                    <span className="text-xs text-gray-500">4.8</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Community website preview component
function CommunityPreview() {
  const [currentPost, setCurrentPost] = useState(0);
  const posts = [
    { title: "프론트엔드 개발 팁 공유", author: "개발자김", likes: 24, comments: 8 },
    { title: "디자인 시스템 구축 경험", author: "디자이너박", likes: 18, comments: 12 },
    { title: "리액트 최적화 방법", author: "코더이", likes: 31, comments: 15 },
    { title: "UX 리서치 가이드", author: "연구원최", likes: 22, comments: 6 }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPost((prev) => (prev + 1) % posts.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full aspect-[4/3] sm:aspect-[4/3] sm:aspect-video bg-white dark:bg-gray-900 rounded-lg overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="bg-gray-50 dark:bg-gray-800 px-3 sm:px-3 sm:px-6 py-2 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 sm:space-x-2 sm:space-x-3">
            <div className="w-4 h-4 sm:w-5 sm:h-5 bg-blue-500 rounded-full flex items-center justify-center">
              <MessageCircle className="w-2 h-2 sm:w-3 sm:h-3 text-white" />
            </div>
            <span className="text-xs sm:text-sm font-bold text-gray-800 dark:text-white">개발자 커뮤니티</span>
          </div>
          <div className="flex space-x-2 sm:space-x-3 sm:space-x-3 sm:space-x-6 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
            <span className="hover:text-blue-500 cursor-pointer hidden sm:inline">홈</span>
            <span className="hover:text-blue-500 cursor-pointer hidden sm:inline">인기글</span>
            <span className="hover:text-blue-500 cursor-pointer hidden sm:inline">Q&A</span>
            <span className="hover:text-blue-500 cursor-pointer">프로필</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row h-[calc(100%-48px)]">
        {/* Left Side - Featured Post */}
        <div className="flex-1 px-3 sm:px-3 sm:px-6 py-2 sm:py-3 sm:py-4 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20">
          <h2 className="text-xs sm:text-sm font-semibold text-gray-800 dark:text-white mb-2 sm:mb-3">🔥 인기 게시글</h2>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPost}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="bg-white dark:bg-gray-800 rounded-lg p-3 sm:p-4 border border-gray-200 dark:border-gray-700"
            >
              <h3 className="text-sm sm:font-medium text-gray-800 dark:text-white mb-1 sm:mb-2">{posts[currentPost].title}</h3>
              <div className="flex items-center justify-between mb-2 sm:mb-3">
                <div className="flex items-center space-x-1 sm:space-x-2">
                  <div className="w-3 h-3 sm:w-4 sm:h-4 bg-blue-500 rounded-full"></div>
                  <span className="text-xs text-gray-600 dark:text-gray-400">{posts[currentPost].author}</span>
                </div>
                <span className="text-xs text-gray-500">2시간 전</span>
              </div>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1">
                  <ThumbsUp className="w-3 h-3 text-blue-500" />
                  <span className="text-xs text-gray-600 dark:text-gray-400">{posts[currentPost].likes}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <MessageCircle className="w-3 h-3 text-gray-500" />
                  <span className="text-xs text-gray-600 dark:text-gray-400">{posts[currentPost].comments}</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Side - Post List */}
        <div className="flex-1 px-3 sm:px-4 py-2 sm:py-3 sm:py-4 bg-white dark:bg-gray-900">
          <h2 className="text-xs sm:text-sm font-semibold text-gray-800 dark:text-white mb-2 sm:mb-3">최신 게시글</h2>
          <div className="space-y-2">
            {posts.map((post, i) => (
              <div key={i} className={`p-2 sm:p-3 rounded-md cursor-pointer transition-colors ${currentPost === i ? 'bg-blue-100 dark:bg-blue-900/30 border border-blue-300 dark:border-blue-600' : 'bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600'}`}>
                <h3 className="text-xs font-medium text-gray-800 dark:text-white mb-1 truncate">{post.title}</h3>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-600 dark:text-gray-400 truncate">{post.author}</span>
                  <div className="flex items-center space-x-1 sm:space-x-2 text-xs text-gray-500">
                    <span>👍 {post.likes}</span>
                    <span>💬 {post.comments}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Media website preview component
function MediaPreview() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentVideo, setCurrentVideo] = useState(0);
  const videos = ["브이로그 #1", "여행기", "요리 레시피", "리뷰"];

  useEffect(() => {
    const interval = setInterval(() => {
      if (isPlaying) {
        setCurrentVideo((prev) => (prev + 1) % videos.length);
      }
    }, 3000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div className="w-full aspect-[4/3] sm:aspect-[4/3] sm:aspect-video bg-white dark:bg-gray-900 rounded-lg overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="bg-gray-50 dark:bg-gray-800 px-3 sm:px-3 sm:px-6 py-2 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 sm:space-x-2 sm:space-x-3">
            <div className="w-4 h-4 sm:w-5 sm:h-5 bg-red-500 rounded-full flex items-center justify-center">
              <Camera className="w-2 h-2 sm:w-3 sm:h-3 text-white" />
            </div>
            <span className="text-xs sm:text-sm font-bold text-gray-800 dark:text-white">미디어 채널</span>
          </div>
          <div className="flex items-center space-x-2 sm:space-x-4">
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center space-x-1 px-2 sm:px-3 py-1 bg-red-500 text-white text-xs rounded-full hover:bg-red-600"
            >
              {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              <span className="hidden sm:inline">{isPlaying ? '일시정지' : '재생'}</span>
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row h-[calc(100%-48px)]">
        {/* Left Side - Main Video */}
        <div className="flex-1 bg-black relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentVideo}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 bg-gradient-to-br from-red-400 to-purple-600 opacity-80 flex items-center justify-center"
            >
              <div className="text-center text-white px-3">
                <div className="w-8 h-8 sm:w-12 sm:h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-1 sm:mb-2">
                  {isPlaying ? <Pause className="w-4 h-4 sm:w-6 sm:h-6" /> : <Play className="w-4 h-4 sm:w-6 sm:h-6" />}
                </div>
                <h3 className="text-sm sm:font-medium">{videos[currentVideo]}</h3>
                <div className="flex items-center justify-center space-x-2 sm:space-x-4 mt-1 sm:mt-2 text-xs sm:text-sm">
                  <span className="flex items-center space-x-1">
                    <Eye className="w-3 h-3" />
                    <span>1.2K</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <Heart className="w-3 h-3" />
                    <span>89</span>
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Side - Video List */}
        <div className="w-full sm:w-64 px-3 sm:px-4 py-2 sm:py-3 sm:py-4 bg-gray-50 dark:bg-gray-800 border-t sm:border-t-0 sm:border-l border-gray-200 dark:border-gray-700">
          <h2 className="text-xs sm:text-sm font-semibold text-gray-800 dark:text-white mb-2 sm:mb-3">추천 영상</h2>
          <div className="grid grid-cols-2 sm:grid-cols-1 gap-2 sm:gap-3 sm:space-y-0">
            {videos.map((video, i) => (
              <div 
                key={i} 
                className={`cursor-pointer ${currentVideo === i ? 'opacity-100' : 'opacity-70'}`}
                onClick={() => setCurrentVideo(i)}
              >
                <div className={`aspect-[4/3] sm:aspect-video rounded-md mb-1 sm:mb-2 bg-gradient-to-br from-red-400 to-purple-600 ${currentVideo === i ? 'ring-2 ring-red-500' : ''}`}></div>
                <h3 className="text-xs font-medium text-gray-800 dark:text-white truncate">{video}</h3>
                <div className="flex items-center space-x-1 sm:space-x-2 mt-1 text-xs text-gray-500">
                  <span>조회수 {Math.floor(Math.random() * 1000) + 100}</span>
                  <span>•</span>
                  <span>1일 전</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Survey website preview component
function SurveyPreview() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [responses, setResponses] = useState([0, 0, 0, 0]);
  const questions = [
    "선호하는 작업 시간대는?",
    "가장 중요한 개발 스킬은?", 
    "원격근무에 대한 의견은?",
    "학습 방법으로 선호하는 것은?"
  ];
  const options = [
    ["오전", "오후", "밤", "새벽"],
    ["프론트엔드", "백엔드", "풀스택", "데이터"],
    ["찬성", "반대", "상황에 따라", "모르겠음"],
    ["동영상", "책", "실습", "멘토링"]
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuestion((prev) => (prev + 1) % questions.length);
      // Simulate response changes
      setResponses(prev => prev.map(() => Math.floor(Math.random() * 100) + 20));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const maxResponse = Math.max(...responses);

  return (
    <div className="w-full aspect-[4/3] sm:aspect-[4/3] sm:aspect-video bg-white dark:bg-gray-900 rounded-lg overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="bg-gray-50 dark:bg-gray-800 px-3 sm:px-3 sm:px-6 py-2 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 sm:space-x-2 sm:space-x-3">
            <div className="w-4 h-4 sm:w-5 sm:h-5 bg-orange-500 rounded-full flex items-center justify-center">
              <BarChart3 className="w-2 h-2 sm:w-3 sm:h-3 text-white" />
            </div>
            <span className="text-xs sm:text-sm font-bold text-gray-800 dark:text-white">개발자 설문조사</span>
          </div>
          <div className="flex items-center space-x-1 sm:space-x-2 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
            <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="hidden sm:inline">실시간 결과</span>
            <span className="sm:hidden">실시간</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row h-[calc(100%-48px)]">
        {/* Left Side - Question */}
        <div className="flex-1 flex flex-col justify-center px-3 sm:px-3 sm:px-6 py-2 sm:py-3 sm:py-4 bg-gradient-to-r from-orange-50 to-yellow-50 dark:from-orange-900/20 dark:to-yellow-900/20">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuestion}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 30 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <div className="text-xs sm:text-sm text-orange-600 dark:text-orange-400 mb-1 sm:mb-2">질문 {currentQuestion + 1}/4</div>
              <h1 className="text-lg sm:text-xl font-bold text-gray-800 dark:text-white mb-4 sm:mb-6">{questions[currentQuestion]}</h1>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                {options[currentQuestion].map((option, i) => (
                  <motion.div
                    key={i}
                    className="px-3 sm:px-4 py-2 sm:py-2 sm:py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg cursor-pointer hover:bg-orange-50 dark:hover:bg-orange-900/30 text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {option}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Side - Live Results */}
        <div className="flex-1 px-3 sm:px-4 py-2 sm:py-3 sm:py-4 bg-white dark:bg-gray-900">
          <h2 className="text-xs sm:text-sm font-semibold text-gray-800 dark:text-white mb-2 sm:mb-3">실시간 응답 현황</h2>
          <div className="space-y-2 sm:space-y-3">
            {options[currentQuestion].map((option, i) => (
              <motion.div
                key={`${currentQuestion}-${i}`}
                initial={{ width: 0 }}
                animate={{ width: `${(responses[i] / maxResponse) * 100}%` }}
                transition={{ duration: 1, delay: i * 0.1 }}
                className="relative"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-medium text-gray-700 dark:text-gray-300 truncate">{option}</span>
                  <span className="text-xs text-gray-500">{responses[i]}명</span>
                </div>
                <div className="h-2 sm:h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-orange-400 to-yellow-400"
                    initial={{ width: 0 }}
                    animate={{ width: `${(responses[i] / maxResponse) * 100}%` }}
                    transition={{ duration: 1, delay: i * 0.1 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Play website preview component  
function PlayPreview() {
  const [score, setScore] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentGame, setCurrentGame] = useState("퀴즈 게임");
  
  useEffect(() => {
    const interval = setInterval(() => {
      if (isPlaying) {
        setScore(prev => prev + Math.floor(Math.random() * 10) + 1);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div className="w-full aspect-[4/3] sm:aspect-[4/3] sm:aspect-video bg-white dark:bg-gray-900 rounded-lg overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="bg-gray-50 dark:bg-gray-800 px-3 sm:px-3 sm:px-6 py-2 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 sm:space-x-2 sm:space-x-3">
            <div className="w-4 h-4 sm:w-5 sm:h-5 bg-pink-500 rounded-full flex items-center justify-center">
              <Play className="w-2 h-2 sm:w-3 sm:h-3 text-white" />
            </div>
            <span className="text-xs sm:text-sm font-bold text-gray-800 dark:text-white">플레이 존</span>
          </div>
          <div className="flex items-center space-x-2 sm:space-x-4">
            <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">점수: <span className="font-bold text-pink-500">{score}</span></div>
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center space-x-1 px-2 sm:px-3 py-1 bg-pink-500 text-white text-xs rounded-full hover:bg-pink-600"
            >
              {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              <span className="hidden sm:inline">{isPlaying ? '일시정지' : '시작'}</span>
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row h-[calc(100%-48px)]">
        {/* Left Side - Game Area */}
        <div className="flex-1 flex flex-col justify-center px-3 sm:px-3 sm:px-6 py-2 sm:py-3 sm:py-4 bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50 dark:from-pink-900/20 dark:via-purple-900/20 dark:to-indigo-900/20">
          <div className="text-center">
            <h1 className="text-lg sm:text-xl font-bold text-gray-800 dark:text-white mb-3 sm:mb-4">{currentGame}</h1>
            <motion.div
              className="w-24 h-24 sm:w-32 sm:h-32 mx-auto mb-4 sm:mb-6 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center cursor-pointer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              animate={isPlaying ? { rotate: 360 } : {}}
              transition={isPlaying ? { duration: 2, repeat: Infinity, ease: "linear" } : {}}
              onClick={() => setScore(prev => prev + 10)}
            >
              <span className="text-xl sm:text-2xl">🎯</span>
            </motion.div>
            <div className="flex justify-center space-x-2 sm:space-x-2 sm:space-x-3">
              {["🎮", "🎲", "🧩", "🎯"].map((emoji, i) => (
                <motion.div
                  key={i}
                  className="w-12 h-12 bg-white dark:bg-gray-800 rounded-lg flex items-center justify-center cursor-pointer text-lg"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {emoji}
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side - Leaderboard */}
        <div className="w-64 px-4 py-4 bg-gray-50 dark:bg-gray-800">
          <h2 className="text-sm font-semibold text-gray-800 dark:text-white mb-3">🏆 리더보드</h2>
          <div className="space-y-2">
            {[
              { name: "플레이어1", score: score + 150 },
              { name: "현재 나", score: score, current: true },
              { name: "플레이어2", score: score - 50 },
              { name: "플레이어3", score: score - 100 }
            ].map((player, i) => (
              <div key={i} className={`flex items-center justify-between p-2 rounded-md ${player.current ? 'bg-pink-100 dark:bg-pink-900/30 border border-pink-300 dark:border-pink-600' : 'bg-white dark:bg-gray-700'}`}>
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-bold text-gray-600 dark:text-gray-400">#{i + 1}</span>
                  <span className="text-sm font-medium text-gray-800 dark:text-white">{player.name}</span>
                  {player.current && <span className="text-xs bg-pink-500 text-white px-1 rounded">나</span>}
                </div>
                <span className="text-sm font-bold text-pink-500">{player.score}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Portfolio website preview component
function PortfolioPreview() {
  return (
    <div className="w-full aspect-[4/3] sm:aspect-[4/3] sm:aspect-video bg-white dark:bg-gray-900 rounded-lg overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="bg-gray-50 dark:bg-gray-800 px-3 sm:px-3 sm:px-6 py-2 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 sm:space-x-2 sm:space-x-3">
            <div className="w-4 h-4 sm:w-5 sm:h-5 bg-purple-500 rounded-full flex items-center justify-center">
              <User className="w-2 h-2 sm:w-3 sm:h-3 text-white" />
            </div>
            <span className="text-xs sm:text-sm font-bold text-gray-800 dark:text-white">김디자이너</span>
          </div>
          <div className="flex space-x-2 sm:space-x-3 sm:space-x-3 sm:space-x-6 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
            <span className="hover:text-purple-500 cursor-pointer hidden sm:inline">홈</span>
            <span className="hover:text-purple-500 cursor-pointer hidden sm:inline">작품</span>
            <span className="hover:text-purple-500 cursor-pointer hidden sm:inline">소개</span>
            <span className="hover:text-purple-500 cursor-pointer">연락</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row h-[calc(100%-48px)]">
        {/* Left Side - Hero Section */}
        <div className="flex-1 flex flex-col justify-center px-3 sm:px-3 sm:px-6 py-2 sm:py-3 sm:py-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
          <h1 className="text-lg sm:text-xl font-bold text-gray-800 dark:text-white mb-1 sm:mb-2">UI/UX 디자이너</h1>
          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 mb-3 sm:mb-4 leading-relaxed">
            사용자 중심의 디자인으로<br />
            더 나은 경험을 만듭니다
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-2 sm:space-x-3 mb-3 sm:mb-4">
            <div className="inline-flex px-3 sm:px-4 py-2 bg-purple-500 text-white text-xs sm:text-sm rounded-full hover:bg-purple-600 cursor-pointer text-center">
              포트폴리오 보기
            </div>
            <div className="inline-flex px-3 sm:px-4 py-2 border border-purple-300 dark:border-purple-600 text-purple-600 dark:text-purple-400 text-xs sm:text-sm rounded-full hover:bg-purple-50 dark:hover:bg-purple-900/30 cursor-pointer text-center">
              연락하기
            </div>
          </div>
          <div className="flex space-x-2 sm:space-x-3 sm:space-x-4">
            <Mail className="w-3 h-3 sm:w-4 sm:h-4 text-gray-500 dark:text-gray-400 hover:text-purple-500 cursor-pointer" />
            <Github className="w-3 h-3 sm:w-4 sm:h-4 text-gray-500 dark:text-gray-400 hover:text-purple-500 cursor-pointer" />
            <Linkedin className="w-3 h-3 sm:w-4 sm:h-4 text-gray-500 dark:text-gray-400 hover:text-purple-500 cursor-pointer" />
          </div>
        </div>

        {/* Right Side - Projects Grid */}
        <div className="flex-1 px-3 sm:px-4 py-2 sm:py-3 sm:py-4 bg-white dark:bg-gray-900">
          <h2 className="text-xs sm:text-sm font-semibold text-gray-800 dark:text-white mb-2 sm:mb-3">최근 프로젝트</h2>
          <div className="grid grid-cols-2 gap-2 h-[calc(100%-24px)] sm:h-[calc(100%-32px)]">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-gray-100 dark:bg-gray-700 rounded-md relative group cursor-pointer overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-pink-400 opacity-20"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xs text-gray-600 dark:text-gray-300 font-medium">프로젝트 {i}</span>
                </div>
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ExternalLink className="w-3 h-3 text-white" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Simple design preview component
function SimplePreview() {
  const [currentSection, setCurrentSection] = useState(0);
  const sections = ["홈", "소개", "서비스", "연락"];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSection((prev) => (prev + 1) % sections.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full aspect-[4/3] sm:aspect-[4/3] sm:aspect-video bg-white dark:bg-gray-900 rounded-lg overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="bg-white dark:bg-gray-900 px-4 sm:px-8 py-2 sm:py-3 sm:py-4 border-b border-gray-100 dark:border-gray-800">
        <div className="flex items-center justify-between">
          <div className="w-2 h-2 bg-black dark:bg-white rounded-full"></div>
          <div className="flex space-x-4 sm:space-x-12 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
            {sections.map((section, i) => (
              <span 
                key={section}
                className={`cursor-pointer transition-colors ${
                  currentSection === i ? 'text-black dark:text-white font-medium' : 'hover:text-gray-800 dark:hover:text-gray-200'
                } ${i > 1 ? 'hidden sm:inline' : ''}`}
              >
                {section}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="h-[calc(100%-64px)] bg-white dark:bg-gray-900">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSection}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
            className="h-full flex flex-col justify-center items-center text-center px-3 sm:px-6 sm:px-16"
          >
            <motion.div
              className="w-12 h-12 sm:w-16 sm:h-16 border border-gray-300 dark:border-gray-600 rounded-sm mb-6 sm:mb-8"
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            >
              <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600"></div>
            </motion.div>
            <h1 className="text-xl sm:text-3xl font-light text-black dark:text-white mb-4 sm:mb-6 tracking-wide">
              {sections[currentSection] === "홈" && "미니멀 디자인"}
              {sections[currentSection] === "소개" && "심플한 아름다움"}
              {sections[currentSection] === "서비스" && "깔끔한 구성"}
              {sections[currentSection] === "연락" && "간단한 소통"}
            </h1>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-500 max-w-md leading-relaxed">
              {sections[currentSection] === "홈" && "필요한 것만 담은 깔끔한 웹사이트"}
              {sections[currentSection] === "소개" && "불필요한 장식을 제거한 순수한 콘텐츠"}
              {sections[currentSection] === "서비스" && "명확하고 직관적인 정보 전달"}
              {sections[currentSection] === "연락" && "effortless@minimal.com"}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

// Colorful design preview component
function ColorfulPreview() {
  const [isAnimating, setIsAnimating] = useState(true);
  const colors = ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", "#FFEAA7", "#DDA0DD"];
  const [currentColorIndex, setCurrentColorIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      if (isAnimating) {
        setCurrentColorIndex((prev) => (prev + 1) % colors.length);
      }
    }, 1500);
    return () => clearInterval(interval);
  }, [isAnimating]);

  return (
    <div className="w-full aspect-[4/3] sm:aspect-[4/3] sm:aspect-video bg-white rounded-lg overflow-hidden shadow-lg border border-gray-200">
      {/* Header */}
      <div className="px-3 sm:px-3 sm:px-6 py-2 sm:py-2 sm:py-3 border-b border-gray-200" style={{ backgroundColor: colors[currentColorIndex] + "20" }}>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 sm:space-x-2 sm:space-x-3">
            <motion.div 
              className="w-4 h-4 sm:w-6 sm:h-6 rounded-full"
              style={{ backgroundColor: colors[currentColorIndex] }}
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <Palette className="w-2.5 h-2.5 sm:w-4 sm:h-4 text-white m-0.5 sm:m-1" />
            </motion.div>
            <span className="text-xs sm:text-sm font-bold text-gray-800">컬러풀 웹사이트</span>
          </div>
          <button 
            onClick={() => setIsAnimating(!isAnimating)}
            className="flex items-center space-x-1 px-2 sm:px-3 py-1 text-[10px] sm:text-xs rounded-full text-white"
            style={{ backgroundColor: colors[currentColorIndex] }}
          >
            {isAnimating ? <Pause className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> : <Play className="w-2.5 h-2.5 sm:w-3 sm:h-3" />}
            <span className="hidden sm:inline">{isAnimating ? '일시정지' : '재생'}</span>
          </button>
        </div>
      </div>

      <div className="h-[calc(100%-48px)] sm:h-[calc(100%-56px)] p-3 sm:p-6" style={{ backgroundColor: colors[currentColorIndex] + "10" }}>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-6 h-full">
          {/* Left Panel */}
          <div className="space-y-4">
            <motion.div 
              className="h-24 rounded-xl p-4 text-white flex items-center justify-center font-bold"
              style={{ backgroundColor: colors[(currentColorIndex + 1) % colors.length] }}
              whileHover={{ scale: 1.05 }}
            >
              활기찬 헤더
            </motion.div>
            <motion.div 
              className="h-16 rounded-xl p-3 text-white flex items-center justify-center text-sm"
              style={{ backgroundColor: colors[(currentColorIndex + 2) % colors.length] }}
              whileHover={{ scale: 1.05 }}
            >
              생동감 넘치는 카드
            </motion.div>
          </div>

          {/* Center Panel */}
          <div className="flex flex-col justify-center items-center">
            <motion.div
              className="w-24 h-24 rounded-full mb-4 flex items-center justify-center"
              style={{ backgroundColor: colors[currentColorIndex] }}
              animate={isAnimating ? { rotate: 360, scale: [1, 1.1, 1] } : {}}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            >
              <span className="text-2xl">🎨</span>
            </motion.div>
            <h2 className="text-xl font-bold text-gray-800 mb-2">다채로운 경험</h2>
            <p className="text-sm text-gray-600 text-center">
              밝고 즐거운 색상으로<br />
              방문자의 시선을 사로잡습니다
            </p>
          </div>

          {/* Right Panel */}
          <div className="space-y-3">
            {colors.slice(0, 4).map((color, i) => (
              <motion.div
                key={i}
                className="h-8 rounded-lg flex items-center justify-center text-white text-xs font-medium"
                style={{ backgroundColor: color }}
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ delay: i * 0.3, duration: 0.8 }}
                whileHover={{ scale: 1.02 }}
              >
                색상 요소 {i + 1}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Retro design preview component
function RetroPreview() {
  const [currentLine, setCurrentLine] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  const lines = ["RETRO WEBSITE", "EST. 1985", "VINTAGE DESIGN", "CLASSIC STYLE"];

  useEffect(() => {
    const interval = setInterval(() => {
      if (isTyping) {
        setCurrentLine((prev) => (prev + 1) % lines.length);
      }
    }, 2000);
    return () => clearInterval(interval);
  }, [isTyping]);

  return (
    <div className="w-full aspect-[4/3] sm:aspect-video bg-black rounded-lg overflow-hidden shadow-lg border border-gray-700" style={{ backgroundColor: '#1a1a1a' }}>
      {/* Header */}
      <div className="px-3 sm:px-6 py-2 sm:py-3 border-b border-yellow-600" style={{ backgroundColor: '#2d2d00', borderColor: '#ffeb3b' }}>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 sm:space-x-3">
            <div className="w-6 h-6 bg-yellow-500 rounded-sm flex items-center justify-center">
              <span className="text-xs font-bold text-black">R</span>
            </div>
            <span className="text-sm font-bold text-yellow-400 font-mono">RETRO.COM</span>
          </div>
          <button 
            onClick={() => setIsTyping(!isTyping)}
            className="flex items-center space-x-1 px-3 py-1 bg-yellow-500 text-black text-xs rounded font-mono"
          >
            {isTyping ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            <span>{isTyping ? 'PAUSE' : 'PLAY'}</span>
          </button>
        </div>
      </div>

      <div className="h-[calc(100%-56px)] flex">
        {/* Left Side - Terminal Style */}
        <div className="flex-1 p-6" style={{ backgroundColor: '#0f0f0f' }}>
          <div className="border-2 border-green-500 h-full p-4 font-mono">
            <div className="text-green-400 text-xs mb-4">
              <span className="animate-pulse">█</span> SYSTEM LOADING...
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentLine}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-green-400 font-mono text-lg mb-4"
              >
                <motion.span
                  initial={{ width: 0 }}
                  animate={{ width: 'auto' }}
                  transition={{ duration: 1, ease: "linear" }}
                  className="inline-block overflow-hidden whitespace-nowrap"
                >
                  &gt; {lines[currentLine]}
                </motion.span>
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                  className="text-green-400"
                >
                  _
                </motion.span>
              </motion.div>
            </AnimatePresence>
            <div className="space-y-2 text-green-400 text-xs">
              <div>WELCOME TO THE PAST</div>
              <div>LOADING NOSTALGIA.EXE...</div>
              <div>PIXEL ART ACTIVATED</div>
            </div>
          </div>
        </div>

        {/* Right Side - Retro Graphics */}
        <div className="w-48 p-4" style={{ backgroundColor: '#1a0033', background: 'linear-gradient(45deg, #1a0033, #330066)' }}>
          <div className="h-full flex flex-col justify-center items-center">
            <motion.div
              className="grid grid-cols-4 gap-1 mb-6"
              animate={isTyping ? { rotate: [0, 90, 180, 270, 360] } : {}}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            >
              {Array.from({ length: 16 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="w-3 h-3"
                  style={{ 
                    backgroundColor: i % 2 === 0 ? '#ff00ff' : '#00ffff'
                  }}
                  animate={isTyping ? { 
                    scale: [1, 1.2, 1],
                    backgroundColor: [
                      i % 2 === 0 ? '#ff00ff' : '#00ffff',
                      i % 2 === 0 ? '#ffff00' : '#ff0000',
                      i % 2 === 0 ? '#ff00ff' : '#00ffff'
                    ]
                  } : {}}
                  transition={{ 
                    duration: 1,
                    repeat: Infinity,
                    delay: i * 0.1
                  }}
                />
              ))}
            </motion.div>
            <div className="text-center">
              <div className="text-yellow-400 font-mono text-xs mb-2">RETRO</div>
              <div className="text-pink-500 font-mono text-xs">VIBES</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Futuristic design preview component
function FuturisticPreview() {
  const [isScanning, setIsScanning] = useState(true);
  const [scanLine, setScanLine] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      if (isScanning) {
        setScanLine((prev) => (prev + 1) % 100);
      }
    }, 50);
    return () => clearInterval(interval);
  }, [isScanning]);

  return (
    <div className="w-full aspect-[4/3] sm:aspect-video bg-gray-900 rounded-lg overflow-hidden shadow-lg border border-cyan-500/30">
      {/* Header */}
      <div className="px-3 sm:px-6 py-2 sm:py-3 border-b border-cyan-500/30 bg-gray-800/50 backdrop-blur-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 sm:space-x-3">
            <motion.div 
              className="w-6 h-6 bg-cyan-500 rounded-sm flex items-center justify-center"
              animate={{ boxShadow: ['0 0 0 0 rgba(6, 182, 212, 0.7)', '0 0 0 10px rgba(6, 182, 212, 0)'] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <Zap className="w-4 h-4 text-black" />
            </motion.div>
            <span className="text-sm font-bold text-cyan-400 font-mono">CYBER.NET</span>
          </div>
          <button 
            onClick={() => setIsScanning(!isScanning)}
            className="flex items-center space-x-1 px-3 py-1 bg-cyan-500 text-black text-xs rounded font-mono hover:bg-cyan-400"
          >
            {isScanning ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            <span>{isScanning ? 'PAUSE' : 'SCAN'}</span>
          </button>
        </div>
      </div>

      <div className="h-[calc(100%-56px)] flex relative">
        {/* Scanning Line Effect */}
        {isScanning && (
          <motion.div
            className="absolute w-full h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent z-10"
            style={{ top: `${scanLine}%` }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 0.5, repeat: Infinity }}
          />
        )}

        {/* Left Panel - Tech Interface */}
        <div className="flex-1 p-6 bg-gradient-to-br from-gray-900 to-gray-800">
          <div className="grid grid-cols-2 gap-4 h-full">
            <div className="space-y-4">
              <motion.div
                className="bg-gray-800 border border-cyan-500/30 rounded-lg p-3"
                whileHover={{ borderColor: 'rgb(6 182 212 / 0.8)', scale: 1.02 }}
              >
                <div className="text-cyan-400 text-xs font-mono mb-2">NEURAL LINK</div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-white text-xs">CONNECTED</span>
                </div>
              </motion.div>
              
              <motion.div
                className="bg-gray-800 border border-purple-500/30 rounded-lg p-3"
                whileHover={{ borderColor: 'rgb(168 85 247 / 0.8)', scale: 1.02 }}
              >
                <div className="text-purple-400 text-xs font-mono mb-2">AI CORE</div>
                <div className="flex items-center space-x-2">
                  <motion.div 
                    className="w-2 h-2 bg-purple-500 rounded-full"
                    animate={{ scale: [1, 1.5, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  ></motion.div>
                  <span className="text-white text-xs">PROCESSING</span>
                </div>
              </motion.div>
            </div>

            <div className="flex flex-col justify-center items-center">
              <motion.div
                className="w-24 h-24 border-2 border-cyan-400 rounded-full mb-4 flex items-center justify-center relative"
                animate={isScanning ? { rotate: 360 } : {}}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              >
                <motion.div
                  className="w-16 h-16 border border-purple-400 rounded-full flex items-center justify-center"
                  animate={isScanning ? { rotate: -360 } : {}}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                >
                  <span className="text-white text-lg">⚡</span>
                </motion.div>
                <div className="absolute w-32 h-32 border border-cyan-500/20 rounded-full animate-ping"></div>
              </motion.div>
              <div className="text-center">
                <div className="text-cyan-400 font-mono text-sm mb-1">FUTURE TECH</div>
                <div className="text-gray-400 text-xs">ADVANCED INTERFACE</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel - Data Visualization */}
        <div className="w-48 p-4 bg-gray-800 border-l border-cyan-500/30">
          <div className="h-full flex flex-col">
            <div className="text-cyan-400 font-mono text-xs mb-4">DATA STREAM</div>
            <div className="space-y-2 flex-1">
              {Array.from({ length: 8 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="bg-gray-700 h-4 rounded flex items-center overflow-hidden"
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ delay: i * 0.2, duration: 0.8 }}
                >
                  <motion.div
                    className="h-full bg-gradient-to-r from-cyan-500 to-purple-500"
                    animate={isScanning ? {
                      width: [0, '100%', 0]
                    } : { width: '60%' }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.1
                    }}
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Organic design preview component
function OrganicPreview() {
  const [isGrowing, setIsGrowing] = useState(true);
  const [leafCount, setLeafCount] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      if (isGrowing) {
        setLeafCount((prev) => prev >= 6 ? 1 : prev + 1);
      }
    }, 2000);
    return () => clearInterval(interval);
  }, [isGrowing]);

  return (
    <div className="w-full aspect-[4/3] sm:aspect-video rounded-lg overflow-hidden shadow-lg" style={{ backgroundColor: '#f7f5f0' }}>
      {/* Header */}
      <div className="px-3 sm:px-6 py-2 sm:py-3 border-b" style={{ backgroundColor: '#e8f5e8', borderColor: '#c8e6c9' }}>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 sm:space-x-3">
            <motion.div 
              className="w-6 h-6 rounded-full flex items-center justify-center"
              style={{ backgroundColor: '#4caf50' }}
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Flower className="w-4 h-4 text-white" />
            </motion.div>
            <span className="text-sm font-semibold" style={{ color: '#2e7d32' }}>자연 친화 웹사이트</span>
          </div>
          <button 
            onClick={() => setIsGrowing(!isGrowing)}
            className="flex items-center space-x-1 px-3 py-1 text-xs rounded-full text-white"
            style={{ backgroundColor: '#4caf50' }}
          >
            {isGrowing ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            <span>{isGrowing ? '일시정지' : '성장시작'}</span>
          </button>
        </div>
      </div>

      <div className="h-[calc(100%-56px)] p-6 flex" style={{ backgroundColor: '#f7f5f0' }}>
        {/* Left Side - Growing Elements */}
        <div className="flex-1 flex items-center justify-center">
          <div className="relative">
            {/* Main Tree/Plant */}
            <motion.div
              className="w-2 rounded-full"
              style={{ backgroundColor: '#8bc34a', height: '120px' }}
              initial={{ height: 0 }}
              animate={{ height: '120px' }}
              transition={{ duration: 2 }}
            />

            {/* Growing Leaves/Branches */}
            {Array.from({ length: leafCount }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full"
                style={{ 
                  backgroundColor: i % 2 === 0 ? '#4caf50' : '#8bc34a',
                  width: '24px',
                  height: '24px',
                  left: i % 2 === 0 ? '-20px' : '8px',
                  top: `${20 + i * 15}px`
                }}
                initial={{ scale: 0, rotate: 0 }}
                animate={{ 
                  scale: 1, 
                  rotate: i % 2 === 0 ? -45 : 45
                }}
                transition={{ 
                  delay: i * 0.5,
                  duration: 0.8,
                  type: "spring"
                }}
              />
            ))}

            {/* Floating Particles */}
            {isGrowing && Array.from({ length: 3 }).map((_, i) => (
              <motion.div
                key={`particle-${i}`}
                className="absolute w-1 h-1 rounded-full"
                style={{ backgroundColor: '#cddc39' }}
                animate={{
                  y: [-20, -60],
                  x: [-10, 10, -5],
                  opacity: [1, 0]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: i * 0.8
                }}
              />
            ))}
          </div>
        </div>

        {/* Right Side - Organic Content */}
        <div className="flex-1 pl-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="h-full flex flex-col justify-center"
          >
            <h2 className="text-2xl font-light mb-4" style={{ color: '#2e7d32' }}>자연스러운 아름다움</h2>
            <p className="text-sm mb-6 leading-relaxed" style={{ color: '#558b2f' }}>
              자연의 색상과 유기적인 곡선으로<br />
              편안하고 따뜻한 분위기를 연출합니다
            </p>

            <div className="space-y-3">
              {["친환경 소재", "자연 색상", "유기적 형태"].map((text, i) => (
                <motion.div
                  key={text}
                  className="flex items-center space-x-2 sm:space-x-3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.3 }}
                >
                  <motion.div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: '#4caf50' }}
                    animate={isGrowing ? { scale: [1, 1.2, 1] } : {}}
                    transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
                  />
                  <span className="text-sm" style={{ color: '#388e3c' }}>{text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

// Drawing design preview component
function DrawingPreview() {
  const [isDrawing, setIsDrawing] = useState(true);
  const [currentPath, setCurrentPath] = useState(0);
  const drawingPaths = [
    "M 10,50 Q 25,10 50,50 T 90,50",
    "M 10,30 L 90,30 M 10,50 L 90,50 M 10,70 L 90,70",
    "M 30,20 Q 50,10 70,20 Q 70,40 50,50 Q 30,40 30,20",
    "M 20,60 Q 50,20 80,60"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      if (isDrawing) {
        setCurrentPath((prev) => (prev + 1) % drawingPaths.length);
      }
    }, 2500);
    return () => clearInterval(interval);
  }, [isDrawing]);

  return (
    <div className="w-full aspect-[4/3] sm:aspect-video rounded-lg overflow-hidden shadow-lg" style={{ backgroundColor: '#fffef7' }}>
      {/* Header */}
      <div className="px-3 sm:px-6 py-2 sm:py-3 border-b-2" style={{ backgroundColor: '#fff8e1', borderColor: '#d4a574' }}>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 sm:space-x-3">
            <motion.div 
              className="w-6 h-6 rounded-sm flex items-center justify-center"
              style={{ backgroundColor: '#ff9800' }}
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <span className="text-white text-xs">✏</span>
            </motion.div>
            <span className="text-sm font-semibold" style={{ color: '#e65100', fontFamily: 'cursive' }}>손그림 스타일</span>
          </div>
          <button 
            onClick={() => setIsDrawing(!isDrawing)}
            className="flex items-center space-x-1 px-3 py-1 text-xs rounded-full text-white font-bold"
            style={{ backgroundColor: '#ff9800' }}
          >
            {isDrawing ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            <span>{isDrawing ? '멈춤' : '그리기'}</span>
          </button>
        </div>
      </div>

      <div className="h-[calc(100%-56px)] p-6 flex" style={{ backgroundColor: '#fffef7' }}>
        {/* Left Side - Drawing Animation */}
        <div className="flex-1 flex items-center justify-center">
          <motion.svg 
            width="200" 
            height="150" 
            viewBox="0 0 100 80"
            style={{ transform: 'rotate(-5deg)' }}
          >
            <defs>
              <filter id="roughpaper">
                <feTurbulence baseFrequency="0.04" numOctaves="5" result="noise" seed="1"/>
                <feDisplacementMap in="SourceGraphic" in2="noise" scale="1"/>
              </filter>
            </defs>
            
            <AnimatePresence mode="wait">
              <motion.path
                key={currentPath}
                d={drawingPaths[currentPath]}
                stroke="#ff9800"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#roughpaper)"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                exit={{ pathLength: 0 }}
                transition={{ duration: 2, ease: "easeInOut" }}
              />
            </AnimatePresence>

            {/* Paper texture dots */}
            {Array.from({ length: 20 }).map((_, i) => (
              <circle
                key={i}
                cx={Math.random() * 100}
                cy={Math.random() * 80}
                r="0.5"
                fill="#e0e0e0"
                opacity="0.3"
              />
            ))}
          </motion.svg>
        </div>

        {/* Right Side - Hand-drawn Content */}
        <div className="flex-1 pl-6">
          <motion.div
            className="h-full flex flex-col justify-center"
            animate={{ rotate: [0, 0.5, -0.5, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <motion.h2 
              className="text-2xl mb-4"
              style={{ 
                color: '#bf360c', 
                fontFamily: 'cursive',
                transform: 'rotate(-1deg)'
              }}
              animate={{ x: [0, 1, -1, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              손그림의 온기
            </motion.h2>
            
            <motion.p 
              className="text-sm mb-6 leading-relaxed"
              style={{ 
                color: '#d84315',
                fontFamily: 'cursive',
                transform: 'rotate(0.5deg)'
              }}
            >
              마치 연필로 직접 그린 듯한<br />
              따뜻하고 친근한 느낌을<br />
              전달하는 웹사이트
            </motion.p>

            <div className="space-y-4">
              {["스케치 스타일", "손글씨 폰트", "자연스러운 선"].map((text, i) => (
                <motion.div
                  key={text}
                  className="flex items-center space-x-2 sm:space-x-3"
                  style={{ transform: `rotate(${i % 2 === 0 ? -0.5 : 0.5}deg)` }}
                  animate={{ y: [0, -1, 1, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                >
                  <motion.div
                    className="w-4 h-4 rounded-sm"
                    style={{ backgroundColor: '#ff9800' }}
                    animate={isDrawing ? { rotate: [0, 10, -10, 0] } : {}}
                    transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                  />
                  <span className="text-sm" style={{ color: '#e65100', fontFamily: 'cursive' }}>{text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

// 3D design preview component
function ThreeDPreview() {
  const [is3DActive, setIs3DActive] = useState(true);
  const [rotationX, setRotationX] = useState(0);
  const [rotationY, setRotationY] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      if (is3DActive) {
        setRotationX((prev) => (prev + 2) % 360);
        setRotationY((prev) => (prev + 1) % 360);
      }
    }, 100);
    return () => clearInterval(interval);
  }, [is3DActive]);

  return (
    <div className="w-full aspect-[4/3] sm:aspect-video bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 rounded-lg overflow-hidden shadow-lg">
      {/* Header */}
      <div className="px-3 sm:px-6 py-2 sm:py-3 border-b border-purple-500/30 bg-black/30 backdrop-blur-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 sm:space-x-3">
            <motion.div 
              className="w-6 h-6 bg-gradient-to-br from-purple-500 to-pink-500 rounded-md flex items-center justify-center"
              animate={{ 
                rotateX: is3DActive ? rotationX : 0,
                rotateY: is3DActive ? rotationY : 0
              }}
              transition={{ duration: 0.1, ease: "linear" }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <span className="text-white text-xs font-bold">3D</span>
            </motion.div>
            <span className="text-sm font-bold text-white">3D 웹사이트</span>
          </div>
          <button 
            onClick={() => setIs3DActive(!is3DActive)}
            className="flex items-center space-x-1 px-3 py-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs rounded-lg font-bold"
          >
            {is3DActive ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            <span>{is3DActive ? '일시정지' : '회전시작'}</span>
          </button>
        </div>
      </div>

      <div className="h-[calc(100%-56px)] p-6 flex items-center justify-center">
        <div className="grid grid-cols-2 gap-8 w-full max-w-md">
          {/* 3D Cube */}
          <div className="flex justify-center items-center">
            <motion.div
              className="relative"
              animate={is3DActive ? {
                rotateX: rotationX,
                rotateY: rotationY
              } : {}}
              transition={{ duration: 0.1, ease: "linear" }}
              style={{ 
                transformStyle: 'preserve-3d',
                width: '80px',
                height: '80px'
              }}
            >
              {/* Cube faces */}
              {[
                { transform: 'rotateY(0deg) translateZ(40px)', bg: 'from-purple-500 to-purple-600' },
                { transform: 'rotateY(90deg) translateZ(40px)', bg: 'from-pink-500 to-pink-600' },
                { transform: 'rotateY(180deg) translateZ(40px)', bg: 'from-blue-500 to-blue-600' },
                { transform: 'rotateY(-90deg) translateZ(40px)', bg: 'from-green-500 to-green-600' },
                { transform: 'rotateX(90deg) translateZ(40px)', bg: 'from-yellow-500 to-yellow-600' },
                { transform: 'rotateX(-90deg) translateZ(40px)', bg: 'from-red-500 to-red-600' }
              ].map((face, i) => (
                <div
                  key={i}
                  className={`absolute w-20 h-20 bg-gradient-to-br ${face.bg} border border-white/20 flex items-center justify-center`}
                  style={{
                    transform: face.transform,
                    transformStyle: 'preserve-3d'
                  }}
                >
                  <span className="text-white font-bold text-sm">{i + 1}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* 3D Pyramid */}
          <div className="flex justify-center items-center">
            <motion.div
              className="relative"
              animate={is3DActive ? {
                rotateX: -rotationX,
                rotateY: -rotationY
              } : {}}
              transition={{ duration: 0.1, ease: "linear" }}
              style={{ 
                transformStyle: 'preserve-3d',
                width: '80px',
                height: '80px'
              }}
            >
              {/* Pyramid faces */}
              <div
                className="absolute w-0 h-0 border-l-10 border-r-10 border-b-20"
                style={{
                  borderLeftColor: 'transparent',
                  borderRightColor: 'transparent',
                  borderBottomColor: '#8b5cf6',
                  transform: 'rotateX(0deg) translateZ(20px)',
                  transformStyle: 'preserve-3d',
                  left: '30px'
                }}
              />
              <div
                className="absolute w-0 h-0 border-l-10 border-r-10 border-b-20"
                style={{
                  borderLeftColor: 'transparent',
                  borderRightColor: 'transparent',
                  borderBottomColor: '#ec4899',
                  transform: 'rotateY(90deg) translateZ(20px)',
                  transformStyle: 'preserve-3d',
                  left: '30px'
                }}
              />
              <div
                className="absolute w-0 h-0 border-l-10 border-r-10 border-b-20"
                style={{
                  borderLeftColor: 'transparent',
                  borderRightColor: 'transparent',
                  borderBottomColor: '#3b82f6',
                  transform: 'rotateY(180deg) translateZ(20px)',
                  transformStyle: 'preserve-3d',
                  left: '30px'
                }}
              />
              <div
                className="absolute w-0 h-0 border-l-10 border-r-10 border-b-20"
                style={{
                  borderLeftColor: 'transparent',
                  borderRightColor: 'transparent',
                  borderBottomColor: '#10b981',
                  transform: 'rotateY(270deg) translateZ(20px)',
                  transformStyle: 'preserve-3d',
                  left: '30px'
                }}
              />
            </motion.div>
          </div>

          {/* Center Text */}
          <div className="col-span-2 text-center">
            <motion.h2 
              className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2"
              animate={is3DActive ? { 
                textShadow: [
                  '0 0 20px rgba(168, 85, 247, 0.5)',
                  '0 0 30px rgba(236, 72, 153, 0.5)',
                  '0 0 20px rgba(168, 85, 247, 0.5)'
                ]
              } : {}}
              transition={{ duration: 2, repeat: Infinity }}
            >
              3D 체험
            </motion.h2>
            <p className="text-sm text-gray-300">
              입체적인 그래픽으로<br />
              생생한 경험을 제공합니다
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Luxury design preview component
function LuxuryPreview() {
  const [isShimmering, setIsShimmering] = useState(true);
  const [currentHighlight, setCurrentHighlight] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      if (isShimmering) {
        setCurrentHighlight((prev) => (prev + 1) % 3);
      }
    }, 2000);
    return () => clearInterval(interval);
  }, [isShimmering]);

  return (
    <div className="w-full aspect-[4/3] sm:aspect-video rounded-lg overflow-hidden shadow-lg" style={{ backgroundColor: '#0a0a0a' }}>
      {/* Header */}
      <div className="px-3 sm:px-6 py-2 sm:py-3 border-b" style={{ backgroundColor: '#1a1a1a', borderColor: '#d4af37' }}>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 sm:space-x-3">
            <motion.div 
              className="w-6 h-6 rounded-sm flex items-center justify-center border"
              style={{ 
                backgroundColor: '#d4af37', 
                borderColor: '#ffd700',
                boxShadow: '0 0 10px rgba(212, 175, 55, 0.3)'
              }}
              animate={isShimmering ? { 
                boxShadow: [
                  '0 0 10px rgba(212, 175, 55, 0.3)',
                  '0 0 20px rgba(255, 215, 0, 0.6)',
                  '0 0 10px rgba(212, 175, 55, 0.3)'
                ]
              } : {}}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Gem className="w-4 h-4 text-black" />
            </motion.div>
            <span className="text-sm font-bold text-yellow-400" style={{ fontFamily: 'serif' }}>LUXURY BRAND</span>
          </div>
          <button 
            onClick={() => setIsShimmering(!isShimmering)}
            className="flex items-center space-x-1 px-3 py-1 text-xs rounded border text-yellow-400 border-yellow-600 hover:bg-yellow-600 hover:text-black transition-colors"
          >
            {isShimmering ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            <span>{isShimmering ? 'PAUSE' : 'SHINE'}</span>
          </button>
        </div>
      </div>

      <div className="h-[calc(100%-56px)] p-8 flex" style={{ backgroundColor: '#0a0a0a' }}>
        {/* Left Side - Luxury Elements */}
        <div className="flex-1 flex flex-col justify-center">
          <div className="space-y-6">
            {['EXCLUSIVE', 'PREMIUM', 'ELITE'].map((text, i) => (
              <motion.div
                key={text}
                className={`p-4 border rounded-lg transition-all ${
                  currentHighlight === i 
                    ? 'border-yellow-400 bg-yellow-400/10' 
                    : 'border-yellow-600/30 bg-transparent'
                }`}
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <motion.div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: '#d4af37' }}
                    animate={isShimmering && currentHighlight === i ? {
                      scale: [1, 1.3, 1],
                      boxShadow: [
                        '0 0 0 0 rgba(212, 175, 55, 0.7)',
                        '0 0 0 10px rgba(212, 175, 55, 0)',
                        '0 0 0 0 rgba(212, 175, 55, 0.7)'
                      ]
                    } : {}}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                  <span 
                    className="text-sm font-semibold tracking-wider text-yellow-400"
                    style={{ fontFamily: 'serif' }}
                  >
                    {text}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Side - Luxury Center Piece */}
        <div className="flex-1 flex flex-col items-center justify-center">
          <motion.div
            className="relative mb-6"
            animate={isShimmering ? { rotate: 360 } : {}}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          >
            <motion.div
              className="w-24 h-24 rounded-full border-2 flex items-center justify-center relative"
              style={{ 
                borderColor: '#d4af37',
                background: 'radial-gradient(circle, rgba(212,175,55,0.1) 0%, rgba(0,0,0,0) 70%)'
              }}
            >
              <motion.div
                className="w-16 h-16 rounded-full border flex items-center justify-center"
                style={{ 
                  borderColor: '#ffd700',
                  backgroundColor: '#1a1a1a'
                }}
                animate={isShimmering ? { 
                  boxShadow: [
                    'inset 0 0 20px rgba(255, 215, 0, 0.2)',
                    'inset 0 0 30px rgba(255, 215, 0, 0.4)',
                    'inset 0 0 20px rgba(255, 215, 0, 0.2)'
                  ]
                } : {}}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <Sparkles className="w-8 h-8 text-yellow-400" />
              </motion.div>

              {/* Orbiting Elements */}
              {Array.from({ length: 4 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 rounded-full"
                  style={{ 
                    backgroundColor: '#d4af37',
                    boxShadow: '0 0 6px rgba(212, 175, 55, 0.6)'
                  }}
                  animate={isShimmering ? {
                    rotate: 360,
                    x: [0, 40 * Math.cos(i * Math.PI / 2), 0],
                    y: [0, 40 * Math.sin(i * Math.PI / 2), 0]
                  } : {}}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "linear",
                    delay: i * 0.5
                  }}
                />
              ))}
            </motion.div>
          </motion.div>

          <motion.h2 
            className="text-2xl font-bold mb-2 text-center"
            style={{ 
              color: '#d4af37',
              fontFamily: 'serif',
              textShadow: '0 0 10px rgba(212, 175, 55, 0.3)'
            }}
            animate={isShimmering ? {
              textShadow: [
                '0 0 10px rgba(212, 175, 55, 0.3)',
                '0 0 20px rgba(255, 215, 0, 0.6)',
                '0 0 10px rgba(212, 175, 55, 0.3)'
              ]
            } : {}}
            transition={{ duration: 2, repeat: Infinity }}
          >
            LUXURY EXPERIENCE
          </motion.h2>
          
          <p className="text-xs text-center text-yellow-600 tracking-wider" style={{ fontFamily: 'serif' }}>
            CRAFTED FOR EXCELLENCE
          </p>
        </div>
      </div>
    </div>
  );
}

// Scroll-type site structure preview component
function ScrollPreview() {
  const [scrollPosition, setScrollPosition] = useState(0);
  const [isScrolling, setIsScrolling] = useState(true);
  const sections = ["Hero", "About", "Services", "Portfolio", "Contact"];

  useEffect(() => {
    const interval = setInterval(() => {
      if (isScrolling) {
        setScrollPosition((prev) => {
          const next = prev + 5;
          return next >= 400 ? 0 : next;
        });
      }
    }, 50);
    return () => clearInterval(interval);
  }, [isScrolling]);

  return (
    <div className="w-full aspect-[4/3] sm:aspect-[4/3] sm:aspect-video bg-white dark:bg-gray-900 rounded-lg overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="bg-gray-50 dark:bg-gray-800 px-3 sm:px-3 sm:px-6 py-2 sm:py-2 sm:py-3 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 sm:space-x-2 sm:space-x-3">
            <motion.div 
              className="w-5 h-5 sm:w-6 sm:h-6 bg-blue-500 rounded-sm flex items-center justify-center"
              animate={{ y: [0, -2, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <ArrowDown className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
            </motion.div>
            <span className="text-xs sm:text-sm font-bold text-gray-800 dark:text-white">스크롤형 사이트</span>
          </div>
          <button 
            onClick={() => setIsScrolling(!isScrolling)}
            className="flex items-center space-x-1 px-2 sm:px-3 py-1 bg-blue-500 text-white text-xs rounded-lg hover:bg-blue-600"
          >
            {isScrolling ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            <span className="hidden sm:inline">{isScrolling ? '일시정지' : '스크롤시작'}</span>
          </button>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="h-[calc(100%-48px)] sm:h-[calc(100%-56px)] relative overflow-hidden">
        <motion.div
          className="absolute w-full"
          animate={{ y: -scrollPosition }}
          transition={{ duration: 0.1, ease: "linear" }}
          style={{ height: '500px' }}
        >
          {sections.map((section, i) => (
            <motion.div
              key={section}
              className="h-20 sm:h-24 border-b border-gray-200 dark:border-gray-700 p-3 sm:p-4 flex items-center justify-between"
              style={{
                backgroundColor: i % 2 === 0 
                  ? 'rgb(249 250 251)' 
                  : 'rgb(243 244 246)',
              }}
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0.7, x: -10 }}
            >
              <div className="flex items-center space-x-2 sm:space-x-3 sm:space-x-4">
                <div 
                  className="w-3 h-3 sm:w-4 sm:h-4 rounded-full"
                  style={{
                    backgroundColor: ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'][i]
                  }}
                />
                <div>
                  <h3 className="text-sm sm:font-semibold text-gray-800 dark:text-white">{section} 섹션</h3>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    {section === "Hero" && "메인 소개 영역"}
                    {section === "About" && "회사 소개"}  
                    {section === "Services" && "제공 서비스"}
                    {section === "Portfolio" && "작업 사례"}
                    {section === "Contact" && "연락처 정보"}
                  </p>
                </div>
              </div>
              
              <div className="text-right">
                <div className="text-xs text-gray-500">스크롤 진행률</div>
                <div className="w-16 h-2 bg-gray-300 rounded-full mt-1 overflow-hidden">
                  <motion.div
                    className="h-full bg-blue-500"
                    animate={{
                      width: scrollPosition >= i * 80 ? '100%' : '0%'
                    }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Scroll Indicator */}
        <div className="absolute right-2 sm:right-4 top-1/2 transform -translate-y-1/2">
          <div className="w-1 h-24 sm:h-32 bg-gray-300 dark:bg-gray-600 rounded-full overflow-hidden">
            <motion.div
              className="w-full bg-blue-500"
              animate={{
                height: `${(scrollPosition / 400) * 100}%`
              }}
              transition={{ duration: 0.1 }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

// Blog-type site structure preview component
function BlogPreview() {
  const [currentPage, setCurrentPage] = useState(0);
  const [isNavigating, setIsNavigating] = useState(true);
  const pages = [
    { title: "홈", content: "메인 페이지", color: "#3b82f6" },
    { title: "블로그", content: "최신 글", color: "#10b981" },
    { title: "프로젝트", content: "작업 목록", color: "#f59e0b" },
    { title: "연락", content: "문의하기", color: "#ef4444" }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      if (isNavigating) {
        setCurrentPage((prev) => (prev + 1) % pages.length);
      }
    }, 2500);
    return () => clearInterval(interval);
  }, [isNavigating]);

  return (
    <div className="w-full aspect-[4/3] sm:aspect-[4/3] sm:aspect-video bg-white dark:bg-gray-900 rounded-lg overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700">
      {/* Header with Navigation */}
      <div className="bg-gray-50 dark:bg-gray-800 px-3 sm:px-3 sm:px-6 py-2 sm:py-2 sm:py-3 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 sm:space-x-2 sm:space-x-3">
            <motion.div 
              className="w-5 h-5 sm:w-6 sm:h-6 bg-green-500 rounded-sm flex items-center justify-center"
              whileHover={{ scale: 1.1 }}
            >
              <Menu className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
            </motion.div>
            <span className="text-xs sm:text-sm font-bold text-gray-800 dark:text-white">블로그형 사이트</span>
          </div>
          
          {/* Navigation Menu */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            <div className="flex space-x-1">
              {pages.map((page, i) => (
                <motion.div
                  key={page.title}
                  className={`px-2 sm:px-3 py-1 text-xs rounded cursor-pointer transition-colors ${
                    currentPage === i 
                      ? 'text-white font-medium' 
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200'
                  } ${i > 1 ? 'hidden sm:block' : ''}`}
                  style={{
                    backgroundColor: currentPage === i ? page.color : 'transparent'
                  }}
                  whileHover={{ scale: 1.05 }}
                >
                  {page.title}
                </motion.div>
              ))}
            </div>
            
            <button 
              onClick={() => setIsNavigating(!isNavigating)}
              className="flex items-center space-x-1 px-2 sm:px-3 py-1 bg-green-500 text-white text-xs rounded-lg hover:bg-green-600"
            >
              {isNavigating ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              <span className="hidden sm:inline">{isNavigating ? '일시정지' : '네비게이션'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Page Content */}
      <div className="h-[calc(100%-56px)] relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 p-6"
            style={{
              background: `linear-gradient(135deg, ${pages[currentPage].color}10, ${pages[currentPage].color}05)`
            }}
          >
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <motion.div
                  className="w-20 h-20 rounded-lg mb-4 mx-auto flex items-center justify-center"
                  style={{ backgroundColor: pages[currentPage].color }}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring" }}
                >
                  <span className="text-2xl text-white font-bold">
                    {pages[currentPage].title[0]}
                  </span>
                </motion.div>
                
                <motion.h2
                  className="text-2xl font-bold mb-2 text-gray-800 dark:text-white"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  {pages[currentPage].title} 페이지
                </motion.h2>
                
                <motion.p
                  className="text-gray-600 dark:text-gray-400"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                >
                  {pages[currentPage].content}를 확인하세요
                </motion.p>

                <motion.div
                  className="flex justify-center space-x-2 mt-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                >
                  {pages.map((_, i) => (
                    <div
                      key={i}
                      className={`w-2 h-2 rounded-full ${
                        i === currentPage ? 'bg-gray-800 dark:bg-white' : 'bg-gray-300 dark:bg-gray-600'
                      }`}
                    />
                  ))}
                </motion.div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

// Slide-type site structure preview component
function SlidePreview() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const slides = [
    { title: "슬라이드 1", subtitle: "시작하기", emoji: "🚀" },
    { title: "슬라이드 2", subtitle: "기능 소개", emoji: "⚡" },
    { title: "슬라이드 3", subtitle: "사용 방법", emoji: "💡" },
    { title: "슬라이드 4", subtitle: "결론", emoji: "✨" }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      if (isPlaying) {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      }
    }, 3000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div className="w-full aspect-[4/3] sm:aspect-[4/3] sm:aspect-video bg-white dark:bg-gray-900 rounded-lg overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="bg-gray-50 dark:bg-gray-800 px-3 sm:px-3 sm:px-6 py-2 sm:py-2 sm:py-3 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 sm:space-x-2 sm:space-x-3">
            <motion.div 
              className="w-5 h-5 sm:w-6 sm:h-6 bg-purple-500 rounded-sm flex items-center justify-center"
              animate={{ x: [0, 3, -3, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
            </motion.div>
            <span className="text-xs sm:text-sm font-bold text-gray-800 dark:text-white">슬라이드형 사이트</span>
          </div>
          
          <div className="flex items-center space-x-2 sm:space-x-2 sm:space-x-3">
            {/* Slide Counter */}
            <div className="text-xs text-gray-600 dark:text-gray-400">
              {currentSlide + 1} / {slides.length}
            </div>
            
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center space-x-1 px-2 sm:px-3 py-1 bg-purple-500 text-white text-xs rounded-lg hover:bg-purple-600"
            >
              {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              <span className="hidden sm:inline">{isPlaying ? '일시정지' : '재생'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Slide Content */}
      <div className="h-[calc(100%-48px)] sm:h-[calc(100%-56px)] relative overflow-hidden bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            transition={{ duration: 0.5, type: "spring" }}
            className="absolute inset-0 flex flex-col items-center justify-center p-8"
          >
            <motion.div
              className="text-6xl mb-4"
              initial={{ scale: 0, rotate: 180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.2, type: "spring" }}
            >
              {slides[currentSlide].emoji}
            </motion.div>
            
            <motion.h1
              className="text-3xl font-bold text-gray-800 dark:text-white mb-2 text-center"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              {slides[currentSlide].title}
            </motion.h1>
            
            <motion.p
              className="text-lg text-gray-600 dark:text-gray-300 text-center"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              {slides[currentSlide].subtitle}
            </motion.p>

            {/* Progress Bar */}
            <motion.div
              className="absolute bottom-8 left-8 right-8"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.5 }}
            >
              <div className="w-full h-1 bg-gray-300 dark:bg-gray-600 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-purple-500"
                  animate={{
                    width: `${((currentSlide + 1) / slides.length) * 100}%`
                  }}
                  transition={{ duration: 0.5 }}
                />
              </div>
              <div className="flex justify-between mt-2 text-xs text-gray-500">
                <span>시작</span>
                <span>끝</span>
              </div>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Arrows */}
        <button className="absolute left-4 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-white dark:bg-gray-800 rounded-full shadow-md flex items-center justify-center hover:scale-110 transition-transform">
          <ChevronLeft className="w-4 h-4 text-gray-600 dark:text-gray-400" />
        </button>
        <button className="absolute right-4 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-white dark:bg-gray-800 rounded-full shadow-md flex items-center justify-center hover:scale-110 transition-transform">
          <ChevronRight className="w-4 h-4 text-gray-600 dark:text-gray-400" />
        </button>
      </div>
    </div>
  );
}

// Interactive-type site structure preview component
function InteractivePreview() {
  const [activeElement, setActiveElement] = useState(0);
  const [isInteracting, setIsInteracting] = useState(true);
  const [clickCount, setClickCount] = useState(0);
  const elements = [
    { type: "button", label: "클릭 버튼", color: "#3b82f6", icon: "🎯" },
    { type: "card", label: "호버 카드", color: "#10b981", icon: "💳" },
    { type: "form", label: "입력 폼", color: "#f59e0b", icon: "📝" },
    { type: "gallery", label: "이미지 갤러리", color: "#ef4444", icon: "🖼️" }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      if (isInteracting) {
        setActiveElement((prev) => (prev + 1) % elements.length);
        setClickCount(prev => prev + 1);
      }
    }, 2000);
    return () => clearInterval(interval);
  }, [isInteracting]);

  return (
    <div className="w-full aspect-[4/3] sm:aspect-[4/3] sm:aspect-video bg-white dark:bg-gray-900 rounded-lg overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="bg-gray-50 dark:bg-gray-800 px-3 sm:px-3 sm:px-6 py-2 sm:py-2 sm:py-3 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 sm:space-x-2 sm:space-x-3">
            <motion.div 
              className="w-5 h-5 sm:w-6 sm:h-6 bg-orange-500 rounded-sm flex items-center justify-center"
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            >
              <MousePointer className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
            </motion.div>
            <span className="text-xs sm:text-sm font-bold text-gray-800 dark:text-white">인터랙티브형 사이트</span>
          </div>
          
          <div className="flex items-center space-x-2 sm:space-x-2 sm:space-x-3">
            <div className="text-xs text-gray-600 dark:text-gray-400">
              상호작용 수: {clickCount}
            </div>
            <button 
              onClick={() => setIsInteracting(!isInteracting)}
              className="flex items-center space-x-1 px-2 sm:px-3 py-1 bg-orange-500 text-white text-xs rounded-lg hover:bg-orange-600"
            >
              {isInteracting ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              <span className="hidden sm:inline">{isInteracting ? '일시정지' : '상호작용시작'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Content */}
      <div className="h-[calc(100%-48px)] sm:h-[calc(100%-56px)] p-3 sm:p-6 bg-gradient-to-br from-orange-50 to-yellow-50 dark:from-orange-900/20 dark:to-yellow-900/20">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 h-full">
          {elements.map((element, i) => (
            <motion.div
              key={element.type}
              className={`rounded-lg p-4 cursor-pointer transition-all ${
                activeElement === i 
                  ? 'ring-2 ring-offset-2 shadow-lg' 
                  : 'hover:shadow-md'
              }`}
              style={{
                backgroundColor: activeElement === i ? element.color + '20' : '#ffffff',
                ...(activeElement === i ? {
                  borderColor: element.color,
                  borderWidth: '2px',
                  borderStyle: 'solid'
                } : {})
              }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              animate={activeElement === i ? {
                scale: [1, 1.05, 1],
                boxShadow: [
                  '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                  '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                  '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                ]
              } : {}}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center justify-center h-full">
                <div className="text-center">
                  <motion.div
                    className="text-3xl mb-2"
                    animate={activeElement === i ? {
                      rotate: [0, 10, -10, 0],
                      scale: [1, 1.2, 1]
                    } : {}}
                    transition={{ duration: 1, repeat: activeElement === i ? Infinity : 0 }}
                  >
                    {element.icon}
                  </motion.div>
                  <h3 className="font-semibold text-gray-800 dark:text-white mb-1">
                    {element.label}
                  </h3>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    {activeElement === i ? '활성 상태' : '대기 중'}
                  </p>
                  
                  {activeElement === i && (
                    <motion.div
                      className="mt-2 px-3 py-1 rounded-full text-xs text-white font-medium"
                      style={{ backgroundColor: element.color }}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                    >
                      상호작용 중!
                    </motion.div>
                  )}
                </div>
              </div>

              {/* Ripple Effect */}
              {activeElement === i && isInteracting && (
                <motion.div
                  className="absolute inset-0 rounded-lg pointer-events-none"
                  style={{
                    background: `radial-gradient(circle, ${element.color}30 0%, transparent 70%)`
                  }}
                  animate={{
                    scale: [0, 2],
                    opacity: [0.6, 0]
                  }}
                  transition={{
                    duration: 1,
                    repeat: Infinity
                  }}
                />
              )}
            </motion.div>
          ))}
        </div>

        {/* Interaction Guide */}
        <motion.div
          className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-xs text-gray-500 text-center"
          animate={{ opacity: [1, 0.5, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          💡 사용자 클릭에 반응하는 인터랙티브 요소들
        </motion.div>
      </div>
    </div>
  );
}

// Menu Bar preview component  
function MenuBarPreview() {
  const [activeMenuItem, setActiveMenuItem] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const menuItems = ["홈", "소개", "서비스", "포트폴리오", "연락처"];

  useEffect(() => {
    const interval = setInterval(() => {
      if (isPlaying) {
        setActiveMenuItem((prev) => (prev + 1) % menuItems.length);
      }
    }, 1500);
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div className="w-full aspect-[4/3] sm:aspect-[4/3] sm:aspect-video bg-white dark:bg-gray-900 rounded-lg overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700">
      {/* Header with controls */}
      <div className="bg-blue-50 dark:bg-blue-900/20 px-3 sm:px-3 sm:px-6 py-2 sm:py-2 sm:py-3 border-b border-blue-200 dark:border-blue-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 sm:space-x-2 sm:space-x-3">
            <motion.div 
              className="w-5 h-5 sm:w-6 sm:h-6 bg-blue-500 rounded-sm flex items-center justify-center"
              animate={{ x: [0, 2, -2, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <Menu className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
            </motion.div>
            <span className="text-xs sm:text-sm font-bold text-gray-800 dark:text-white">메뉴 바형 사이트</span>
          </div>
          
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center space-x-1 px-2 sm:px-3 py-1 bg-blue-500 text-white text-xs rounded-lg hover:bg-blue-600"
          >
            {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            <span className="hidden sm:inline">{isPlaying ? '일시정지' : '재생'}</span>
          </button>
        </div>
      </div>

      {/* Menu Bar Demo */}
      <div className="h-[calc(100%-48px)] sm:h-[calc(100%-56px)] bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20">
        {/* Top Menu Bar */}
        <div className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 px-3 sm:px-3 sm:px-6 py-2 sm:py-2 sm:py-3">
          <div className="flex items-center justify-between">
            <div className="font-bold text-sm sm:text-lg text-blue-600 dark:text-blue-400">LOGO</div>
            <div className="flex space-x-2 sm:space-x-3 sm:space-x-6">
              {menuItems.map((item, index) => (
                <motion.div
                  key={item}
                  className={`text-xs sm:text-sm cursor-pointer px-2 py-1 rounded transition-all ${
                    activeMenuItem === index 
                      ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30' 
                      : 'text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400'
                  }`}
                  animate={activeMenuItem === index ? { scale: [1, 1.05, 1] } : {}}
                  transition={{ duration: 0.3 }}
                >
                  {item}
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex flex-col items-center justify-center h-[calc(100%-60px)] p-4 sm:p-8">
          <motion.div
            key={activeMenuItem}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="text-center"
          >
            <h2 className="text-lg sm:text-2xl font-bold text-gray-800 dark:text-white mb-2">
              {menuItems[activeMenuItem]} 페이지
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">
              상단 메뉴를 클릭하면 바로 이동할 수 있어요
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

// Bento Menu preview component  
function BentoMenuPreview() {
  const [hoveredCard, setHoveredCard] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(true);
  const cards = [
    { title: "홈", icon: "🏠", color: "#3b82f6" },
    { title: "갤러리", icon: "🖼️", color: "#10b981" },
    { title: "소개", icon: "👤", color: "#f59e0b" },
    { title: "블로그", icon: "📝", color: "#ef4444" },
    { title: "연락", icon: "📞", color: "#8b5cf6" },
    { title: "서비스", icon: "⚡", color: "#06b6d4" }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      if (isPlaying) {
        setHoveredCard((prev) => (prev + 1) % cards.length);
      }
    }, 1200);
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div className="w-full aspect-[4/3] sm:aspect-[4/3] sm:aspect-video bg-white dark:bg-gray-900 rounded-lg overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="bg-green-50 dark:bg-green-900/20 px-3 sm:px-3 sm:px-6 py-2 sm:py-2 sm:py-3 border-b border-green-200 dark:border-green-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 sm:space-x-2 sm:space-x-3">
            <motion.div 
              className="w-5 h-5 sm:w-6 sm:h-6 bg-green-500 rounded-sm flex items-center justify-center"
              animate={{ rotate: [0, 90, 180, 270, 360] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            >
              <Grid className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
            </motion.div>
            <span className="text-xs sm:text-sm font-bold text-gray-800 dark:text-white">벤토 메뉴형 사이트</span>
          </div>
          
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center space-x-1 px-2 sm:px-3 py-1 bg-green-500 text-white text-xs rounded-lg hover:bg-green-600"
          >
            {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            <span className="hidden sm:inline">{isPlaying ? '일시정지' : '재생'}</span>
          </button>
        </div>
      </div>

      {/* Bento Grid */}
      <div className="h-[calc(100%-48px)] sm:h-[calc(100%-56px)] p-3 sm:p-6 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-4 h-full">
          {cards.map((card, index) => (
            <motion.div
              key={card.title}
              className="rounded-lg p-3 sm:p-4 cursor-pointer transition-all duration-300 flex flex-col items-center justify-center text-center shadow-sm"
              style={{ 
                backgroundColor: hoveredCard === index ? card.color + '20' : '#ffffff',
                borderColor: hoveredCard === index ? card.color : '#e5e7eb'
              }}
              animate={hoveredCard === index ? { 
                scale: [1, 1.05, 1],
                boxShadow: [
                  '0 1px 3px rgba(0,0,0,0.1)',
                  '0 10px 25px rgba(0,0,0,0.15)',
                  '0 1px 3px rgba(0,0,0,0.1)'
                ]
              } : {}}
              transition={{ duration: 0.6 }}
            >
              <div className="text-2xl sm:text-3xl mb-1 sm:mb-2">{card.icon}</div>
              <div className="text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-300">
                {card.title}
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          className="text-center mt-2 sm:mt-4 text-xs text-gray-500"
          animate={{ opacity: [1, 0.5, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          💡 각 블록을 클릭해서 메뉴 이동
        </motion.div>
      </div>
    </div>
  );
}

// Hamburger Menu preview component  
function HamburgerMenuPreview() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const menuItems = ["홈", "소개", "서비스", "갤러리", "연락처"];

  useEffect(() => {
    const interval = setInterval(() => {
      if (isPlaying) {
        setIsMenuOpen((prev) => !prev);
      }
    }, 2000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div className="w-full aspect-[4/3] sm:aspect-[4/3] sm:aspect-video bg-white dark:bg-gray-900 rounded-lg overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="bg-purple-50 dark:bg-purple-900/20 px-3 sm:px-3 sm:px-6 py-2 sm:py-2 sm:py-3 border-b border-purple-200 dark:border-purple-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 sm:space-x-2 sm:space-x-3">
            <motion.div 
              className="w-5 h-5 sm:w-6 sm:h-6 bg-purple-500 rounded-sm flex items-center justify-center"
              animate={{ rotateY: [0, 180, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <AlignJustify className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
            </motion.div>
            <span className="text-xs sm:text-sm font-bold text-gray-800 dark:text-white">햄버거 메뉴형 사이트</span>
          </div>
          
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center space-x-1 px-2 sm:px-3 py-1 bg-purple-500 text-white text-xs rounded-lg hover:bg-purple-600"
          >
            {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            <span className="hidden sm:inline">{isPlaying ? '일시정지' : '재생'}</span>
          </button>
        </div>
      </div>

      {/* Hamburger Demo */}
      <div className="h-[calc(100%-48px)] sm:h-[calc(100%-56px)] bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 relative">
        {/* Top Bar with Hamburger */}
        <div className="bg-white dark:bg-gray-800 shadow-sm px-3 sm:px-3 sm:px-6 py-2 sm:py-2 sm:py-3 flex items-center justify-between">
          <div className="font-bold text-sm sm:text-lg text-purple-600 dark:text-purple-400">LOGO</div>
          <motion.button
            className="w-6 h-6 sm:w-8 sm:h-8 flex flex-col justify-center items-center space-y-1"
            animate={isMenuOpen ? { rotate: 90 } : { rotate: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div 
              className="w-4 h-0.5 sm:w-5 sm:h-0.5 bg-gray-600 dark:bg-gray-300 rounded"
              animate={isMenuOpen ? { rotate: 45, y: 1.5 } : { rotate: 0, y: 0 }}
            />
            <motion.div 
              className="w-4 h-0.5 sm:w-5 sm:h-0.5 bg-gray-600 dark:bg-gray-300 rounded"
              animate={isMenuOpen ? { opacity: 0 } : { opacity: 1 }}
            />
            <motion.div 
              className="w-4 h-0.5 sm:w-5 sm:h-0.5 bg-gray-600 dark:bg-gray-300 rounded"
              animate={isMenuOpen ? { rotate: -45, y: -1.5 } : { rotate: 0, y: 0 }}
            />
          </motion.button>
        </div>

        {/* Main Content */}
        <div className="flex items-center justify-center h-[calc(100%-60px)] p-4 sm:p-8">
          <div className="text-center">
            <h2 className="text-lg sm:text-2xl font-bold text-gray-800 dark:text-white mb-2">
              메인 콘텐츠 영역
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">
              햄버거 메뉴로 공간을 효율적으로 활용
            </p>
          </div>
        </div>

        {/* Slide Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <>
              <motion.div
                className="absolute inset-0 bg-black bg-opacity-30"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              />
              <motion.div
                className="absolute top-0 right-0 w-48 sm:w-64 h-full bg-white dark:bg-gray-800 shadow-2xl"
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
              >
                <div className="p-4 sm:p-6">
                  <div className="text-sm sm:text-lg font-bold text-gray-800 dark:text-white mb-4 sm:mb-6">메뉴</div>
                  <div className="space-y-3 sm:space-y-4">
                    {menuItems.map((item, index) => (
                      <motion.div
                        key={item}
                        className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 cursor-pointer hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        {item}
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// Filter Menu preview component  
function FilterMenuPreview() {
  const [selectedFilter, setSelectedFilter] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const filters = ["전체", "디자인", "개발", "마케팅", "사진"];
  const items = [
    { title: "웹사이트 디자인", category: 1, color: "#3b82f6" },
    { title: "모바일 앱 개발", category: 2, color: "#10b981" },
    { title: "브랜드 마케팅", category: 3, color: "#f59e0b" },
    { title: "제품 사진촬영", category: 4, color: "#ef4444" },
    { title: "UI/UX 디자인", category: 1, color: "#8b5cf6" },
    { title: "백엔드 개발", category: 2, color: "#06b6d4" }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      if (isPlaying) {
        setSelectedFilter((prev) => (prev + 1) % filters.length);
      }
    }, 2000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const filteredItems = selectedFilter === 0 ? items : items.filter(item => item.category === selectedFilter);

  return (
    <div className="w-full aspect-[4/3] sm:aspect-[4/3] sm:aspect-video bg-white dark:bg-gray-900 rounded-lg overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="bg-orange-50 dark:bg-orange-900/20 px-3 sm:px-3 sm:px-6 py-2 sm:py-2 sm:py-3 border-b border-orange-200 dark:border-orange-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 sm:space-x-2 sm:space-x-3">
            <motion.div 
              className="w-5 h-5 sm:w-6 sm:h-6 bg-orange-500 rounded-sm flex items-center justify-center"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <Filter className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
            </motion.div>
            <span className="text-xs sm:text-sm font-bold text-gray-800 dark:text-white">도너 메뉴형 사이트</span>
          </div>
          
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center space-x-1 px-2 sm:px-3 py-1 bg-orange-500 text-white text-xs rounded-lg hover:bg-orange-600"
          >
            {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            <span className="hidden sm:inline">{isPlaying ? '일시정지' : '재생'}</span>
          </button>
        </div>
      </div>

      {/* Filter Demo */}
      <div className="h-[calc(100%-48px)] sm:h-[calc(100%-56px)] bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-900/20 dark:to-amber-900/20">
        {/* Filter Bar */}
        <div className="bg-white dark:bg-gray-800 shadow-sm px-3 sm:px-3 sm:px-6 py-2 sm:py-2 sm:py-3 border-b border-gray-200 dark:border-gray-700">
          <div className="flex flex-wrap gap-1 sm:gap-2">
            {filters.map((filter, index) => (
              <motion.button
                key={filter}
                className={`px-2 sm:px-3 py-1 text-xs sm:text-sm rounded-full transition-all ${
                  selectedFilter === index
                    ? 'bg-orange-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-orange-100 dark:hover:bg-orange-900/30'
                }`}
                animate={selectedFilter === index ? { scale: [1, 1.05, 1] } : {}}
                transition={{ duration: 0.3 }}
              >
                {filter}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Filtered Content */}
        <div className="p-3 sm:p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedFilter}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3"
            >
              {filteredItems.map((item, index) => (
                <motion.div
                  key={`${selectedFilter}-${index}`}
                  className="bg-white dark:bg-gray-800 rounded-lg p-3 sm:p-4 shadow-sm border border-gray-200 dark:border-gray-700"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div 
                    className="w-full h-12 sm:h-16 rounded mb-2 flex items-center justify-center text-white text-xs sm:text-sm font-medium"
                    style={{ backgroundColor: item.color }}
                  >
                    {item.title}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        <motion.div 
          className="absolute bottom-2 left-1/2 transform -translate-x-1/2 text-xs text-gray-500 text-center"
          animate={{ opacity: [1, 0.5, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          💡 필터로 원하는 콘텐츠만 선별
        </motion.div>
      </div>
    </div>
  );
}

// Grid Layout preview component  
function GridPreview() {
  const [currentView, setCurrentView] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const gridItems = [
    { title: "기사 1", type: "article", color: "#3b82f6", size: "large" },
    { title: "사진 1", type: "image", color: "#10b981", size: "medium" },
    { title: "광고", type: "ad", color: "#f59e0b", size: "small" },
    { title: "기사 2", type: "article", color: "#ef4444", size: "medium" },
    { title: "사진 2", type: "image", color: "#8b5cf6", size: "large" },
    { title: "뉴스", type: "news", color: "#06b6d4", size: "small" },
    { title: "기사 3", type: "article", color: "#84cc16", size: "medium" },
    { title: "사진 3", type: "image", color: "#f97316", size: "small" }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      if (isPlaying) {
        setCurrentView((prev) => (prev + 1) % 3); // 3 different grid arrangements
      }
    }, 2500);
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div className="w-full aspect-[4/3] sm:aspect-[4/3] sm:aspect-video bg-white dark:bg-gray-900 rounded-lg overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="bg-blue-50 dark:bg-blue-900/20 px-3 sm:px-3 sm:px-6 py-2 sm:py-2 sm:py-3 border-b border-blue-200 dark:border-blue-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 sm:space-x-2 sm:space-x-3">
            <motion.div 
              className="w-5 h-5 sm:w-6 sm:h-6 bg-blue-500 rounded-sm flex items-center justify-center"
              animate={{ rotate: [0, 90, 180, 270, 360] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            >
              <Grid className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
            </motion.div>
            <span className="text-xs sm:text-sm font-bold text-gray-800 dark:text-white">격자형 레이아웃</span>
          </div>
          
          <div className="flex items-center space-x-2 sm:space-x-2 sm:space-x-3">
            <div className="text-xs text-gray-600 dark:text-gray-400">
              배치 {currentView + 1}/3
            </div>
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center space-x-1 px-2 sm:px-3 py-1 bg-blue-500 text-white text-xs rounded-lg hover:bg-blue-600"
            >
              {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              <span className="hidden sm:inline">{isPlaying ? '일시정지' : '재생'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Grid Demo */}
      <div className="h-[calc(100%-48px)] sm:h-[calc(100%-56px)] p-3 sm:p-6 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.6 }}
            className="grid gap-2 sm:gap-3 h-full"
            style={{
              gridTemplateColumns: currentView === 0 
                ? 'repeat(3, 1fr)' 
                : currentView === 1 
                ? '2fr 1fr 1fr' 
                : '1fr 2fr 1fr',
              gridTemplateRows: 'repeat(3, 1fr)'
            }}
          >
            {gridItems.slice(0, 6).map((item, index) => (
              <motion.div
                key={`${currentView}-${index}`}
                className="rounded-lg p-2 sm:p-3 text-white text-center flex flex-col justify-center shadow-sm"
                style={{ 
                  backgroundColor: item.color,
                  gridColumn: currentView === 0 && index === 0 ? 'span 2' : 
                             currentView === 1 && index === 1 ? 'span 1' :
                             currentView === 2 && index === 2 ? 'span 2' : 'span 1',
                  gridRow: currentView === 1 && index === 0 ? 'span 2' : 
                          currentView === 2 && index === 1 ? 'span 2' : 'span 1'
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="text-xs sm:text-sm font-semibold">{item.title}</div>
                <div className="text-xs opacity-75 mt-1">{item.type}</div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
        
        <motion.div 
          className="text-center mt-2 sm:mt-4 text-xs text-gray-500"
          animate={{ opacity: [1, 0.5, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          📐 잡지 스타일의 유연한 격자 배치
        </motion.div>
      </div>
    </div>
  );
}

// Card Layout preview component  
function CardPreview() {
  const [flippedCard, setFlippedCard] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(true);
  const cards = [
    { title: "프로젝트 A", subtitle: "웹 디자인", color: "#3b82f6", icon: "🎨" },
    { title: "프로젝트 B", subtitle: "모바일 앱", color: "#10b981", icon: "📱" },
    { title: "프로젝트 C", subtitle: "브랜딩", color: "#f59e0b", icon: "✨" },
    { title: "프로젝트 D", subtitle: "사진", color: "#ef4444", icon: "📸" },
    { title: "프로젝트 E", subtitle: "영상", color: "#8b5cf6", icon: "🎬" },
    { title: "프로젝트 F", subtitle: "일러스트", color: "#06b6d4", icon: "🖌️" }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      if (isPlaying) {
        setFlippedCard((prev) => (prev + 1) % cards.length);
      }
    }, 1800);
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div className="w-full aspect-[4/3] sm:aspect-[4/3] sm:aspect-video bg-white dark:bg-gray-900 rounded-lg overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="bg-green-50 dark:bg-green-900/20 px-3 sm:px-3 sm:px-6 py-2 sm:py-2 sm:py-3 border-b border-green-200 dark:border-green-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 sm:space-x-2 sm:space-x-3">
            <motion.div 
              className="w-5 h-5 sm:w-6 sm:h-6 bg-green-500 rounded-sm flex items-center justify-center"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Square className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
            </motion.div>
            <span className="text-xs sm:text-sm font-bold text-gray-800 dark:text-white">카드형 레이아웃</span>
          </div>
          
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center space-x-1 px-2 sm:px-3 py-1 bg-green-500 text-white text-xs rounded-lg hover:bg-green-600"
          >
            {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            <span className="hidden sm:inline">{isPlaying ? '일시정지' : '재생'}</span>
          </button>
        </div>
      </div>

      {/* Card Demo */}
      <div className="h-[calc(100%-48px)] sm:h-[calc(100%-56px)] p-3 sm:p-6 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-4 h-full">
          {cards.map((card, index) => (
            <motion.div
              key={card.title}
              className="relative rounded-lg shadow-sm cursor-pointer overflow-hidden"
              style={{ 
                backgroundColor: flippedCard === index ? card.color : '#ffffff',
                transformStyle: 'preserve-3d'
              }}
              animate={flippedCard === index ? { 
                rotateY: [0, 180, 360],
                scale: [1, 1.05, 1]
              } : {}}
              transition={{ duration: 1.5 }}
            >
              {/* Front of card */}
              <div className="h-full p-2 sm:p-4 flex flex-col justify-center items-center text-center">
                <div className="text-2xl sm:text-3xl mb-1 sm:mb-2">{card.icon}</div>
                <div className={`text-xs sm:text-sm font-semibold mb-1 ${
                  flippedCard === index ? 'text-white' : 'text-gray-800 dark:text-gray-200'
                }`}>
                  {card.title}
                </div>
                <div className={`text-xs ${
                  flippedCard === index ? 'text-white/80' : 'text-gray-500 dark:text-gray-400'
                }`}>
                  {card.subtitle}
                </div>
              </div>
              
              {/* Highlight effect */}
              {flippedCard === index && (
                <motion.div
                  className="absolute inset-0 bg-white bg-opacity-20 rounded-lg"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{ duration: 1.5 }}
                />
              )}
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          className="text-center mt-2 sm:mt-4 text-xs text-gray-500"
          animate={{ opacity: [1, 0.5, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          🃏 카드 스타일로 정보를 깔끔하게 정리
        </motion.div>
      </div>
    </div>
  );
}

// Fullscreen Layout preview component  
function FullscreenPreview() {
  const [currentSection, setCurrentSection] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const sections = [
    { title: "웅장한 시작", subtitle: "임팩트 있는 첫 화면", color: "#3b82f6", bg: "from-blue-600 to-purple-600" },
    { title: "몰입감 있는 콘텐츠", subtitle: "화면을 가득 채운 경험", color: "#10b981", bg: "from-green-600 to-blue-600" },
    { title: "강렬한 마무리", subtitle: "기억에 남는 결말", color: "#f59e0b", bg: "from-orange-600 to-red-600" }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      if (isPlaying) {
        setCurrentSection((prev) => (prev + 1) % sections.length);
      }
    }, 3000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div className="w-full aspect-[4/3] sm:aspect-[4/3] sm:aspect-video bg-white dark:bg-gray-900 rounded-lg overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="bg-purple-50 dark:bg-purple-900/20 px-3 sm:px-3 sm:px-6 py-2 sm:py-2 sm:py-3 border-b border-purple-200 dark:border-purple-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 sm:space-x-2 sm:space-x-3">
            <motion.div 
              className="w-5 h-5 sm:w-6 sm:h-6 bg-purple-500 rounded-sm flex items-center justify-center"
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <Square className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
            </motion.div>
            <span className="text-xs sm:text-sm font-bold text-gray-800 dark:text-white">풀스크린 레이아웃</span>
          </div>
          
          <div className="flex items-center space-x-2 sm:space-x-2 sm:space-x-3">
            <div className="text-xs text-gray-600 dark:text-gray-400">
              섹션 {currentSection + 1}/{sections.length}
            </div>
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center space-x-1 px-2 sm:px-3 py-1 bg-purple-500 text-white text-xs rounded-lg hover:bg-purple-600"
            >
              {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              <span className="hidden sm:inline">{isPlaying ? '일시정지' : '재생'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Fullscreen Demo */}
      <div className="h-[calc(100%-48px)] sm:h-[calc(100%-56px)] relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSection}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 1 }}
            className={`absolute inset-0 bg-gradient-to-br ${sections[currentSection].bg} flex flex-col items-center justify-center text-white text-center p-4 sm:p-8`}
          >
            <motion.h1
              className="text-lg sm:text-3xl font-bold mb-2 sm:mb-4"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              {sections[currentSection].title}
            </motion.h1>
            
            <motion.p
              className="text-xs sm:text-lg opacity-90"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              {sections[currentSection].subtitle}
            </motion.p>

            {/* Decorative elements */}
            <motion.div
              className="absolute top-4 right-4 w-16 h-16 sm:w-24 sm:h-24 border border-white/30 rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            />
            
            <motion.div
              className="absolute bottom-4 left-4 w-8 h-8 sm:w-12 sm:h-12 bg-white/20 rounded-lg"
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 90, 0]
              }}
              transition={{ duration: 4, repeat: Infinity }}
            />
          </motion.div>
        </AnimatePresence>
        
        <motion.div 
          className="absolute bottom-2 left-1/2 transform -translate-x-1/2 text-xs text-white/70 text-center"
          animate={{ opacity: [1, 0.5, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          🖥️ 화면 전체를 활용한 임팩트
        </motion.div>
      </div>
    </div>
  );
}

// Center Layout preview component  
function CenterPreview() {
  const [contentType, setContentType] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const contentTypes = [
    { type: "text", title: "깔끔한 텍스트", content: "중요한 내용만 중앙에", icon: "📝" },
    { type: "image", title: "포커스 이미지", content: "시선을 집중시키는 비주얼", icon: "🖼️" },
    { type: "form", title: "간단한 폼", content: "사용자의 입력을 받는 공간", icon: "📋" }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      if (isPlaying) {
        setContentType((prev) => (prev + 1) % contentTypes.length);
      }
    }, 2200);
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div className="w-full aspect-[4/3] sm:aspect-[4/3] sm:aspect-video bg-white dark:bg-gray-900 rounded-lg overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="bg-yellow-50 dark:bg-yellow-900/20 px-3 sm:px-3 sm:px-6 py-2 sm:py-2 sm:py-3 border-b border-yellow-200 dark:border-yellow-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 sm:space-x-2 sm:space-x-3">
            <motion.div 
              className="w-5 h-5 sm:w-6 sm:h-6 bg-yellow-500 rounded-sm flex items-center justify-center"
              animate={{ x: [0, 5, 0, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <Circle className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
            </motion.div>
            <span className="text-xs sm:text-sm font-bold text-gray-800 dark:text-white">가운데 정렬 레이아웃</span>
          </div>
          
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center space-x-1 px-2 sm:px-3 py-1 bg-yellow-500 text-white text-xs rounded-lg hover:bg-yellow-600"
          >
            {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            <span className="hidden sm:inline">{isPlaying ? '일시정지' : '재생'}</span>
          </button>
        </div>
      </div>

      {/* Center Demo */}
      <div className="h-[calc(100%-48px)] sm:h-[calc(100%-56px)] bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 flex items-center justify-center p-4 sm:p-8">
        <div className="w-full max-w-xs sm:max-w-md">
          <AnimatePresence mode="wait">
            <motion.div
              key={contentType}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -30, scale: 1.1 }}
              transition={{ duration: 0.8 }}
              className="bg-white dark:bg-gray-800 rounded-lg p-4 sm:p-6 shadow-lg text-center"
            >
              <motion.div
                className="text-3xl sm:text-4xl mb-2 sm:mb-4"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
              >
                {contentTypes[contentType].icon}
              </motion.div>
              
              <motion.h3
                className="text-sm sm:text-lg font-semibold text-gray-800 dark:text-white mb-1 sm:mb-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                {contentTypes[contentType].title}
              </motion.h3>
              
              <motion.p
                className="text-xs sm:text-sm text-gray-600 dark:text-gray-300"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                {contentTypes[contentType].content}
              </motion.p>

              {/* Interactive elements based on content type */}
              {contentType === 2 && (
                <motion.div
                  className="mt-3 sm:mt-4 space-y-2"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                >
                  <div className="w-full h-6 sm:h-8 bg-gray-100 dark:bg-gray-700 rounded"></div>
                  <div className="w-full h-6 sm:h-8 bg-gray-100 dark:bg-gray-700 rounded"></div>
                  <div className="w-1/2 h-6 sm:h-8 bg-yellow-400 rounded mx-auto"></div>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
        
        <motion.div 
          className="absolute bottom-2 left-1/2 transform -translate-x-1/2 text-xs text-gray-500 text-center"
          animate={{ opacity: [1, 0.5, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          🎯 콘텐츠에 집중하는 중앙 배치
        </motion.div>
      </div>
    </div>
  );
}

// Parallax Effect preview component  
function ParallaxPreview() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      if (isPlaying) {
        setScrollProgress((prev) => (prev + 0.5) % 100);
      }
    }, 50);
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div className="w-full aspect-[4/3] sm:aspect-[4/3] sm:aspect-video bg-white dark:bg-gray-900 rounded-lg overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="bg-indigo-50 dark:bg-indigo-900/20 px-3 sm:px-3 sm:px-6 py-2 sm:py-2 sm:py-3 border-b border-indigo-200 dark:border-indigo-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 sm:space-x-2 sm:space-x-3">
            <motion.div 
              className="w-5 h-5 sm:w-6 sm:h-6 bg-indigo-500 rounded-sm flex items-center justify-center"
              animate={{ y: [0, -3, 0, 3, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <ArrowUp className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
            </motion.div>
            <span className="text-xs sm:text-sm font-bold text-gray-800 dark:text-white">패럴랙스 스크롤</span>
          </div>
          
          <div className="flex items-center space-x-2 sm:space-x-2 sm:space-x-3">
            <div className="text-xs text-gray-600 dark:text-gray-400">
              스크롤 {Math.round(scrollProgress)}%
            </div>
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center space-x-1 px-2 sm:px-3 py-1 bg-indigo-500 text-white text-xs rounded-lg hover:bg-indigo-600"
              data-testid="button-parallax-play-pause"
            >
              {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              <span className="hidden sm:inline">{isPlaying ? '일시정지' : '재생'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Parallax Demo */}
      <div className="h-[calc(100%-48px)] sm:h-[calc(100%-56px)] relative overflow-hidden bg-gradient-to-b from-sky-400 to-blue-600">
        {/* Background Layer (moves slower) */}
        <motion.div 
          className="absolute inset-0 bg-gradient-to-b from-purple-400 to-pink-400"
          style={{
            y: scrollProgress * -0.3
          }}
        >
          <div className="absolute top-4 right-4 text-4xl sm:text-6xl opacity-30">🌄</div>
          <div className="absolute top-12 left-4 text-2xl sm:text-4xl opacity-40">☁️</div>
          <div className="absolute bottom-8 right-8 text-3xl sm:text-5xl opacity-35">🌊</div>
        </motion.div>

        {/* Middle Layer (normal speed) */}
        <motion.div 
          className="absolute inset-0 flex items-center justify-center"
          style={{
            y: scrollProgress * -0.6
          }}
        >
          <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 sm:p-8 text-white text-center">
            <h2 className="text-lg sm:text-2xl font-bold mb-2">패럴랙스 효과</h2>
            <p className="text-xs sm:text-sm opacity-90">서로 다른 속도로 움직이는 레이어들</p>
          </div>
        </motion.div>

        {/* Foreground Layer (moves faster) */}
        <motion.div 
          className="absolute bottom-0 left-0 right-0 h-16 sm:h-24 bg-gradient-to-t from-black/30 to-transparent"
          style={{
            y: scrollProgress * -1
          }}
        >
          <div className="absolute bottom-2 left-4 text-lg sm:text-2xl">🌿</div>
          <div className="absolute bottom-3 right-8 text-xl sm:text-3xl">🦋</div>
        </motion.div>

        {/* Scroll Indicator */}
        <div className="absolute right-2 sm:right-4 top-1/2 transform -translate-y-1/2">
          <div className="w-1 h-16 sm:h-24 bg-white/30 rounded-full overflow-hidden">
            <motion.div
              className="w-full bg-white rounded-full"
              style={{
                height: `${scrollProgress}%`
              }}
            />
          </div>
        </div>
        
        <motion.div 
          className="absolute bottom-2 left-1/2 transform -translate-x-1/2 text-xs text-white/70 text-center"
          animate={{ opacity: [1, 0.5, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          📜 다층 스크롤로 입체감 연출
        </motion.div>
      </div>
    </div>
  );
}

// Interaction Button Effect preview component  
function InteractionButtonPreview() {
  const [hoveredButton, setHoveredButton] = useState(-1);
  const [clickedButton, setClickedButton] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(true);
  const buttons = [
    { label: "호버 효과", color: "#3b82f6", effect: "hover" },
    { label: "클릭 반응", color: "#10b981", effect: "click" },
    { label: "리플 효과", color: "#f59e0b", effect: "ripple" },
    { label: "모프 버튼", color: "#ef4444", effect: "morph" }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      if (isPlaying) {
        const randomButton = Math.floor(Math.random() * buttons.length);
        setHoveredButton(randomButton);
        setTimeout(() => {
          setClickedButton(randomButton);
          setTimeout(() => {
            setClickedButton(-1);
            setHoveredButton(-1);
          }, 500);
        }, 800);
      }
    }, 2000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div className="w-full aspect-[4/3] sm:aspect-[4/3] sm:aspect-video bg-white dark:bg-gray-900 rounded-lg overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="bg-emerald-50 dark:bg-emerald-900/20 px-3 sm:px-3 sm:px-6 py-2 sm:py-2 sm:py-3 border-b border-emerald-200 dark:border-emerald-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 sm:space-x-2 sm:space-x-3">
            <motion.div 
              className="w-5 h-5 sm:w-6 sm:h-6 bg-emerald-500 rounded-sm flex items-center justify-center"
              animate={{ scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <MousePointer className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
            </motion.div>
            <span className="text-xs sm:text-sm font-bold text-gray-800 dark:text-white">인터랙션 버튼</span>
          </div>
          
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center space-x-1 px-2 sm:px-3 py-1 bg-emerald-500 text-white text-xs rounded-lg hover:bg-emerald-600"
            data-testid="button-interaction-play-pause"
          >
            {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            <span className="hidden sm:inline">{isPlaying ? '일시정지' : '재생'}</span>
          </button>
        </div>
      </div>

      {/* Button Demo */}
      <div className="h-[calc(100%-48px)] sm:h-[calc(100%-56px)] p-3 sm:p-6 bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-6 h-full">
          {buttons.map((button, index) => (
            <motion.div
              key={button.label}
              className="flex items-center justify-center"
            >
              <motion.button
                className="relative px-4 sm:px-3 sm:px-6 py-2 sm:py-2 sm:py-3 rounded-lg font-semibold text-white text-xs sm:text-sm overflow-hidden cursor-pointer shadow-lg"
                style={{ backgroundColor: button.color }}
                animate={hoveredButton === index ? {
                  scale: [1, 1.05, 1.02],
                  boxShadow: [
                    '0 4px 6px rgba(0,0,0,0.1)',
                    '0 20px 25px rgba(0,0,0,0.25)',
                    '0 10px 15px rgba(0,0,0,0.15)'
                  ]
                } : clickedButton === index ? {
                  scale: [1, 0.95, 1.05, 1],
                  rotateX: [0, -10, 10, 0]
                } : {}}
                transition={{ duration: 0.6, type: "spring" }}
                data-testid={`button-demo-${index}`}
              >
                {button.label}
                
                {/* Ripple Effect */}
                {clickedButton === index && button.effect === "ripple" && (
                  <motion.div
                    className="absolute inset-0 bg-white rounded-lg"
                    initial={{ scale: 0, opacity: 0.5 }}
                    animate={{ scale: 2, opacity: 0 }}
                    transition={{ duration: 0.6 }}
                  />
                )}
                
                {/* Hover Glow */}
                {hoveredButton === index && button.effect === "hover" && (
                  <motion.div
                    className="absolute inset-0 bg-white/20 rounded-lg"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 1.5 }}
                  />
                )}
                
                {/* Morph Effect */}
                {(hoveredButton === index || clickedButton === index) && button.effect === "morph" && (
                  <motion.div
                    className="absolute inset-0 border-2 border-white/50 rounded-lg"
                    animate={{
                      borderRadius: ["0.5rem", "2rem", "0.5rem"],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{ duration: 1 }}
                  />
                )}
              </motion.button>
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          className="text-center mt-2 sm:mt-4 text-xs text-gray-500"
          animate={{ opacity: [1, 0.5, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          🎮 다양한 버튼 인터랙션 효과
        </motion.div>
      </div>
    </div>
  );
}

// Smooth Transition Effect preview component  
function SmoothTransitionPreview() {
  const [currentPage, setCurrentPage] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const pages = [
    { title: "홈페이지", subtitle: "시작하는 곳", color: "from-blue-500 to-purple-600", icon: "🏠" },
    { title: "소개페이지", subtitle: "우리에 대해", color: "from-green-500 to-blue-500", icon: "👋" },
    { title: "서비스", subtitle: "제공하는 것", color: "from-orange-500 to-red-500", icon: "⚡" },
    { title: "연락처", subtitle: "소통하는 곳", color: "from-purple-500 to-pink-500", icon: "📞" }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      if (isPlaying) {
        setCurrentPage((prev) => (prev + 1) % pages.length);
      }
    }, 2500);
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div className="w-full aspect-[4/3] sm:aspect-[4/3] sm:aspect-video bg-white dark:bg-gray-900 rounded-lg overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="bg-pink-50 dark:bg-pink-900/20 px-3 sm:px-3 sm:px-6 py-2 sm:py-2 sm:py-3 border-b border-pink-200 dark:border-pink-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 sm:space-x-2 sm:space-x-3">
            <motion.div 
              className="w-5 h-5 sm:w-6 sm:h-6 bg-pink-500 rounded-sm flex items-center justify-center"
              animate={{ rotateY: [0, 180, 360] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
            </motion.div>
            <span className="text-xs sm:text-sm font-bold text-gray-800 dark:text-white">자연스러운 페이지 전환</span>
          </div>
          
          <div className="flex items-center space-x-2 sm:space-x-2 sm:space-x-3">
            <div className="text-xs text-gray-600 dark:text-gray-400">
              {pages[currentPage].title}
            </div>
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center space-x-1 px-2 sm:px-3 py-1 bg-pink-500 text-white text-xs rounded-lg hover:bg-pink-600"
              data-testid="button-transition-play-pause"
            >
              {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              <span className="hidden sm:inline">{isPlaying ? '일시정지' : '재생'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Transition Demo */}
      <div className="h-[calc(100%-48px)] sm:h-[calc(100%-56px)] relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ x: 300, opacity: 0, rotateY: 15 }}
            animate={{ x: 0, opacity: 1, rotateY: 0 }}
            exit={{ x: -300, opacity: 0, rotateY: -15 }}
            transition={{ 
              duration: 1.2, 
              ease: [0.4, 0, 0.2, 1],
              type: "spring",
              stiffness: 100
            }}
            className={`absolute inset-0 bg-gradient-to-br ${pages[currentPage].color} flex flex-col items-center justify-center text-white`}
          >
            <motion.div
              initial={{ scale: 0, rotate: 180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.3, duration: 0.8, type: "spring" }}
              className="text-4xl sm:text-6xl mb-3 sm:mb-6"
            >
              {pages[currentPage].icon}
            </motion.div>
            
            <motion.h1
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="text-xl sm:text-3xl font-bold mb-1 sm:mb-2"
            >
              {pages[currentPage].title}
            </motion.h1>
            
            <motion.p
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="text-sm sm:text-lg opacity-90"
            >
              {pages[currentPage].subtitle}
            </motion.p>

            {/* Page Dots */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2"
            >
              {pages.map((_, index) => (
                <div
                  key={index}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentPage ? 'bg-white' : 'bg-white/40'
                  }`}
                />
              ))}
            </motion.div>
          </motion.div>
        </AnimatePresence>
        
        <motion.div 
          className="absolute bottom-2 right-4 text-xs text-white/70 text-center"
          animate={{ opacity: [1, 0.5, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          🎬 부드러운 페이지 전환
        </motion.div>
      </div>
    </div>
  );
}

// Minimal Effect preview component  
function MinimalPreview() {
  const [focusedElement, setFocusedElement] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(true);
  const elements = [
    { type: "title", text: "깔끔한 제목", position: "top" },
    { type: "text", text: "간결한 설명", position: "center" },
    { type: "button", text: "단순한 버튼", position: "bottom" }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      if (isPlaying) {
        setFocusedElement((prev) => (prev + 1) % (elements.length + 1) - 1);
      }
    }, 2000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div className="w-full aspect-[4/3] sm:aspect-[4/3] sm:aspect-video bg-white dark:bg-gray-900 rounded-lg overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="bg-gray-50 dark:bg-gray-800 px-3 sm:px-3 sm:px-6 py-2 sm:py-2 sm:py-3 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 sm:space-x-2 sm:space-x-3">
            <motion.div 
              className="w-5 h-5 sm:w-6 sm:h-6 bg-gray-500 rounded-sm flex items-center justify-center"
              animate={{ opacity: [1, 0.5, 1] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <Circle className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
            </motion.div>
            <span className="text-xs sm:text-sm font-bold text-gray-800 dark:text-white">미니멀 효과</span>
          </div>
          
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center space-x-1 px-2 sm:px-3 py-1 bg-gray-500 text-white text-xs rounded-lg hover:bg-gray-600"
            data-testid="button-minimal-play-pause"
          >
            {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            <span className="hidden sm:inline">{isPlaying ? '일시정지' : '재생'}</span>
          </button>
        </div>
      </div>

      {/* Minimal Demo */}
      <div className="h-[calc(100%-48px)] sm:h-[calc(100%-56px)] bg-gradient-to-br from-gray-50 to-slate-100 dark:from-gray-900 dark:to-slate-800 flex flex-col items-center justify-center p-6 sm:p-12 space-y-6 sm:space-y-8">
        {elements.map((element, index) => (
          <motion.div
            key={element.type}
            className="text-center"
            animate={{
              opacity: focusedElement === -1 ? 1 : focusedElement === index ? 1 : 0.3,
              scale: focusedElement === index ? 1.05 : 1,
              y: focusedElement === index ? -5 : 0
            }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {element.type === "title" && (
              <h1 className="text-lg sm:text-2xl font-light text-gray-800 dark:text-gray-200 tracking-wide">
                {element.text}
              </h1>
            )}
            
            {element.type === "text" && (
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 max-w-xs leading-relaxed">
                {element.text}
              </p>
            )}
            
            {element.type === "button" && (
              <motion.button
                className="px-4 sm:px-3 sm:px-6 py-2 border border-gray-300 dark:border-gray-600 text-xs sm:text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-300 rounded-sm"
                whileHover={{ borderColor: "#6b7280" }}
                whileTap={{ scale: 0.98 }}
              >
                {element.text}
              </motion.button>
            )}
            
            {/* Subtle focus indicator */}
            {focusedElement === index && (
              <motion.div
                className="absolute -inset-2 border border-gray-300 dark:border-gray-600 rounded-sm"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 0.3, scale: 1 }}
                exit={{ opacity: 0, scale: 1.2 }}
                transition={{ duration: 0.5 }}
              />
            )}
          </motion.div>
        ))}
        
        <motion.div 
          className="absolute bottom-2 left-1/2 transform -translate-x-1/2 text-xs text-gray-400 text-center"
          animate={{ opacity: [1, 0.3, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          ✨ 절제된 우아함
        </motion.div>
      </div>
    </div>
  );
}

// Universal Responsive preview component  
function UniversalPreview() {
  const [currentDevice, setCurrentDevice] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const devices = [
    { name: "Mobile", width: "50%", height: "75%", icon: "📱", color: "#10b981" },
    { name: "Tablet", width: "70%", height: "85%", icon: "📱", color: "#3b82f6" },
    { name: "Desktop", width: "95%", height: "90%", icon: "💻", color: "#8b5cf6" },
    { name: "Watch", width: "35%", height: "35%", icon: "⌚", color: "#f59e0b" }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      if (isPlaying) {
        setCurrentDevice((prev) => (prev + 1) % devices.length);
      }
    }, 2500);
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div className="w-full aspect-[4/3] sm:aspect-[4/3] sm:aspect-video bg-white dark:bg-gray-900 rounded-lg overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="bg-green-50 dark:bg-green-900/20 px-3 sm:px-3 sm:px-6 py-2 sm:py-2 sm:py-3 border-b border-green-200 dark:border-green-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 sm:space-x-2 sm:space-x-3">
            <motion.div 
              className="w-5 h-5 sm:w-6 sm:h-6 bg-green-500 rounded-sm flex items-center justify-center"
              animate={{ 
                scale: [1, 1.2, 1], 
                rotateY: [0, 180, 360] 
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <Smartphone className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
            </motion.div>
            <span className="text-xs sm:text-sm font-bold text-gray-800 dark:text-white">모바일 웹 범용형</span>
          </div>
          
          <div className="flex items-center space-x-2 sm:space-x-2 sm:space-x-3">
            <div className="text-xs text-gray-600 dark:text-gray-400">
              {devices[currentDevice].name}
            </div>
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center space-x-1 px-2 sm:px-3 py-1 bg-green-500 text-white text-xs rounded-lg hover:bg-green-600"
              data-testid="button-universal-play-pause"
            >
              {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              <span className="hidden sm:inline">{isPlaying ? '일시정지' : '재생'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Device Demo */}
      <div className="h-[calc(100%-48px)] sm:h-[calc(100%-56px)] p-3 sm:p-6 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 flex items-center justify-center">
        <div className="relative w-full h-full flex items-center justify-center">
          {/* Device Frame */}
          <motion.div
            className="relative bg-gray-800 rounded-xl shadow-2xl flex items-center justify-center"
            animate={{
              width: devices[currentDevice].width,
              height: devices[currentDevice].height,
              borderRadius: currentDevice === 3 ? "50%" : "0.75rem"
            }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
          >
            {/* Screen */}
            <motion.div 
              className="w-[90%] h-[85%] bg-white rounded-lg overflow-hidden shadow-inner"
              style={{
                borderRadius: currentDevice === 3 ? "50%" : "0.5rem"
              }}
            >
              {/* Responsive Content */}
              <div className="h-full bg-gradient-to-br from-white to-gray-100 p-2 sm:p-4 flex flex-col">
                <motion.div 
                  className="flex-1 flex flex-col space-y-2"
                  animate={{
                    fontSize: currentDevice === 0 ? "0.7rem" : currentDevice === 3 ? "0.5rem" : "0.8rem"
                  }}
                >
                  {/* Header */}
                  <div 
                    className="h-6 sm:h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded flex items-center justify-center text-white font-bold"
                    style={{ backgroundColor: devices[currentDevice].color }}
                  >
                    <span className="text-xs">웹사이트</span>
                  </div>
                  
                  {/* Content Layout */}
                  <motion.div 
                    className="flex-1 grid gap-1 sm:gap-2"
                    animate={{
                      gridTemplateColumns: currentDevice === 0 || currentDevice === 3 ? "1fr" : 
                                         currentDevice === 1 ? "1fr 1fr" : "1fr 1fr 1fr"
                    }}
                    transition={{ duration: 0.8 }}
                  >
                    {Array.from({ length: currentDevice === 0 || currentDevice === 3 ? 3 : currentDevice === 1 ? 4 : 6 }).map((_, i) => (
                      <motion.div 
                        key={i}
                        className="bg-gray-200 rounded flex items-center justify-center text-gray-600"
                        animate={{
                          height: currentDevice === 0 ? "20px" : currentDevice === 3 ? "12px" : "24px"
                        }}
                      >
                        <div className="w-1/2 h-1/2 bg-gray-300 rounded-sm"></div>
                      </motion.div>
                    ))}
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>

            {/* Device Icon */}
            <motion.div 
              className="absolute -top-3 -right-3 text-lg sm:text-2xl"
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 10, -10, 0]
              }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              {devices[currentDevice].icon}
            </motion.div>
          </motion.div>

          {/* Device Indicators */}
          <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-2">
            {devices.map((device, index) => (
              <div
                key={device.name}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentDevice ? 'bg-green-500' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
        
        <motion.div 
          className="absolute bottom-2 right-4 text-xs text-gray-500 text-center"
          animate={{ opacity: [1, 0.5, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          🔄 모든 기기에 최적화
        </motion.div>
      </div>
    </div>
  );
}

// Mobile First preview component  
function MobileFirstPreview() {
  const [expandStage, setExpandStage] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const stages = [
    { name: "Mobile Core", width: "45%", elements: 2, color: "#10b981" },
    { name: "Mobile Enhanced", width: "50%", elements: 3, color: "#059669" },
    { name: "Tablet Adapted", width: "70%", elements: 4, color: "#3b82f6" },
    { name: "Desktop Expanded", width: "90%", elements: 6, color: "#8b5cf6" }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      if (isPlaying) {
        setExpandStage((prev) => (prev + 1) % stages.length);
      }
    }, 2000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div className="w-full aspect-[4/3] sm:aspect-[4/3] sm:aspect-video bg-white dark:bg-gray-900 rounded-lg overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="bg-blue-50 dark:bg-blue-900/20 px-3 sm:px-3 sm:px-6 py-2 sm:py-2 sm:py-3 border-b border-blue-200 dark:border-blue-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 sm:space-x-2 sm:space-x-3">
            <motion.div 
              className="w-5 h-5 sm:w-6 sm:h-6 bg-blue-500 rounded-sm flex items-center justify-center"
              animate={{ 
                scale: [1, 1.3, 1], 
                rotate: [0, 360] 
              }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <ArrowUpRight className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
            </motion.div>
            <span className="text-xs sm:text-sm font-bold text-gray-800 dark:text-white">모바일 전용</span>
          </div>
          
          <div className="flex items-center space-x-2 sm:space-x-2 sm:space-x-3">
            <div className="text-xs text-gray-600 dark:text-gray-400">
              {stages[expandStage].name}
            </div>
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center space-x-1 px-2 sm:px-3 py-1 bg-blue-500 text-white text-xs rounded-lg hover:bg-blue-600"
              data-testid="button-mobile-first-play-pause"
            >
              {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              <span className="hidden sm:inline">{isPlaying ? '일시정지' : '재생'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile First Demo */}
      <div className="h-[calc(100%-48px)] sm:h-[calc(100%-56px)] p-3 sm:p-6 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 flex items-center justify-center">
        <div className="relative w-full h-full flex items-center justify-center">
          {/* Expanding Container */}
          <motion.div
            className="relative bg-white rounded-xl shadow-xl border-2 border-gray-200 overflow-hidden"
            animate={{
              width: stages[expandStage].width,
              height: "80%",
              borderColor: stages[expandStage].color
            }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          >
            {/* Mobile-First Content */}
            <div className="h-full p-2 sm:p-4 flex flex-col">
              {/* Always visible mobile header */}
              <motion.div 
                className="h-8 sm:h-10 bg-gradient-to-r from-emerald-400 to-green-500 rounded-md flex items-center justify-center text-white font-bold text-xs sm:text-sm mb-2 sm:mb-3"
                animate={{ opacity: [0.8, 1, 0.8] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                📱 모바일 우선 콘텐츠
              </motion.div>

              {/* Progressive Enhancement Content */}
              <motion.div 
                className="flex-1 grid gap-2 overflow-hidden"
                animate={{
                  gridTemplateColumns: 
                    expandStage === 0 ? "1fr" :
                    expandStage === 1 ? "1fr" :
                    expandStage === 2 ? "1fr 1fr" : "1fr 1fr 1fr",
                  gridTemplateRows: 
                    expandStage <= 1 ? "repeat(2, 1fr)" :
                    expandStage === 2 ? "repeat(2, 1fr)" : "repeat(2, 1fr)"
                }}
                transition={{ duration: 1, delay: 0.3 }}
              >
                {Array.from({ length: stages[expandStage].elements }).map((_, i) => (
                  <motion.div 
                    key={i}
                    className="bg-gray-100 rounded-lg flex items-center justify-center text-gray-600 overflow-hidden"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ 
                      opacity: 1, 
                      scale: 1,
                      backgroundColor: i === 0 ? "#dcfce7" : "#f3f4f6"
                    }}
                    transition={{ delay: 0.5 + i * 0.2, duration: 0.8 }}
                  >
                    <div className="text-center">
                      <div className="text-xs font-semibold">
                        {i === 0 ? "핵심" : `추가 ${i}`}
                      </div>
                      <div className="text-[10px] opacity-70">
                        {expandStage <= 1 ? "모바일" : expandStage === 2 ? "태블릿" : "데스크톱"}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {/* Enhancement indicator */}
              <motion.div 
                className="mt-2 text-center text-xs text-gray-500"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                → 단계별 기능 확장
              </motion.div>
            </div>

            {/* Scale indicator */}
            <motion.div 
              className="absolute top-2 right-2 px-2 py-1 bg-white/80 rounded-full text-xs font-semibold shadow-sm"
              style={{ color: stages[expandStage].color }}
            >
              {Math.round((expandStage + 1) * 25)}%
            </motion.div>
          </motion.div>

          {/* Mobile Icon */}
          <motion.div 
            className="absolute left-4 top-1/2 transform -translate-y-1/2 text-2xl sm:text-3xl"
            animate={{ 
              x: [0, 10, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            📱
          </motion.div>
        </div>
        
        <motion.div 
          className="absolute bottom-2 left-1/2 transform -translate-x-1/2 text-xs text-gray-500 text-center"
          animate={{ opacity: [1, 0.5, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          📱→💻 모바일부터 확장
        </motion.div>
      </div>
    </div>
  );
}

// Desktop First preview component  
function DesktopFirstPreview() {
  const [shrinkStage, setShrinkStage] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const stages = [
    { name: "Desktop Full", width: "90%", elements: 8, color: "#8b5cf6" },
    { name: "Desktop Optimized", width: "85%", elements: 6, color: "#7c3aed" },
    { name: "Tablet Adapted", width: "70%", elements: 4, color: "#3b82f6" },
    { name: "Mobile Condensed", width: "45%", elements: 3, color: "#10b981" }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      if (isPlaying) {
        setShrinkStage((prev) => (prev + 1) % stages.length);
      }
    }, 2000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div className="w-full aspect-[4/3] sm:aspect-[4/3] sm:aspect-video bg-white dark:bg-gray-900 rounded-lg overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="bg-purple-50 dark:bg-purple-900/20 px-3 sm:px-3 sm:px-6 py-2 sm:py-2 sm:py-3 border-b border-purple-200 dark:border-purple-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 sm:space-x-2 sm:space-x-3">
            <motion.div 
              className="w-5 h-5 sm:w-6 sm:h-6 bg-purple-500 rounded-sm flex items-center justify-center"
              animate={{ 
                scale: [1, 0.8, 1], 
                rotate: [0, -360] 
              }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <ArrowDownLeft className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
            </motion.div>
            <span className="text-xs sm:text-sm font-bold text-gray-800 dark:text-white">웹 전용</span>
          </div>
          
          <div className="flex items-center space-x-2 sm:space-x-2 sm:space-x-3">
            <div className="text-xs text-gray-600 dark:text-gray-400">
              {stages[shrinkStage].name}
            </div>
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center space-x-1 px-2 sm:px-3 py-1 bg-purple-500 text-white text-xs rounded-lg hover:bg-purple-600"
              data-testid="button-desktop-first-play-pause"
            >
              {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              <span className="hidden sm:inline">{isPlaying ? '일시정지' : '재생'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Desktop First Demo */}
      <div className="h-[calc(100%-48px)] sm:h-[calc(100%-56px)] p-3 sm:p-6 bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-purple-900/20 dark:to-indigo-900/20 flex items-center justify-center">
        <div className="relative w-full h-full flex items-center justify-center">
          {/* Shrinking Container */}
          <motion.div
            className="relative bg-white rounded-xl shadow-xl border-2 border-gray-200 overflow-hidden"
            animate={{
              width: stages[shrinkStage].width,
              height: "80%",
              borderColor: stages[shrinkStage].color
            }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          >
            {/* Desktop-First Content */}
            <div className="h-full p-2 sm:p-4 flex flex-col">
              {/* Rich desktop header */}
              <motion.div 
                className="h-8 sm:h-10 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-md flex items-center justify-center text-white font-bold text-xs sm:text-sm mb-2 sm:mb-3"
                animate={{ opacity: [0.8, 1, 0.8] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                💻 데스크톱 우선 콘텐츠
              </motion.div>

              {/* Graceful Degradation Content */}
              <motion.div 
                className="flex-1 grid gap-2 overflow-hidden"
                animate={{
                  gridTemplateColumns: 
                    shrinkStage === 0 ? "repeat(4, 1fr)" :
                    shrinkStage === 1 ? "repeat(3, 1fr)" :
                    shrinkStage === 2 ? "repeat(2, 1fr)" : "1fr",
                  gridTemplateRows: 
                    shrinkStage === 0 ? "repeat(2, 1fr)" :
                    shrinkStage === 1 ? "repeat(2, 1fr)" :
                    shrinkStage === 2 ? "repeat(2, 1fr)" : "repeat(3, 1fr)"
                }}
                transition={{ duration: 1, delay: 0.3 }}
              >
                {Array.from({ length: stages[shrinkStage].elements }).map((_, i) => (
                  <motion.div 
                    key={i}
                    className="bg-gray-100 rounded-lg flex items-center justify-center text-gray-600 overflow-hidden"
                    animate={{ 
                      opacity: i < stages[shrinkStage].elements ? 1 : 0,
                      scale: i < stages[shrinkStage].elements ? 1 : 0.8,
                      backgroundColor: i === 0 ? "#e0e7ff" : "#f3f4f6"
                    }}
                    transition={{ delay: 0.3 + i * 0.1, duration: 0.6 }}
                  >
                    <div className="text-center">
                      <div className="text-xs font-semibold">
                        {i === 0 ? "주요" : i < 4 ? "보조" : "추가"}
                      </div>
                      <div className="text-[10px] opacity-70">
                        {shrinkStage <= 1 ? "데스크톱" : shrinkStage === 2 ? "태블릿" : "모바일"}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {/* Graceful degradation indicator */}
              <motion.div 
                className="mt-2 text-center text-xs text-gray-500"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                ← 단계별 기능 간소화
              </motion.div>
            </div>

            {/* Scale indicator */}
            <motion.div 
              className="absolute top-2 right-2 px-2 py-1 bg-white/80 rounded-full text-xs font-semibold shadow-sm"
              style={{ color: stages[shrinkStage].color }}
            >
              {Math.round((4 - shrinkStage) * 25)}%
            </motion.div>
          </motion.div>

          {/* Desktop Icon */}
          <motion.div 
            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-2xl sm:text-3xl"
            animate={{ 
              x: [0, -10, 0],
              scale: [1, 0.9, 1]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            💻
          </motion.div>
        </div>
        
        <motion.div 
          className="absolute bottom-2 left-1/2 transform -translate-x-1/2 text-xs text-gray-500 text-center"
          animate={{ opacity: [1, 0.5, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          💻→📱 데스크톱부터 축소
        </motion.div>
      </div>
    </div>
  );
}

const previewComponents: Record<string, React.ComponentType> = {
  portfolio: PortfolioPreview,
  store: StorePreview,
  community: CommunityPreview,
  media: MediaPreview,
  survey: SurveyPreview,
  play: PlayPreview,
  simple: SimplePreview,
  colorful: ColorfulPreview,
  retro: RetroPreview,
  futuristic: FuturisticPreview,
  organic: OrganicPreview,
  drawing: DrawingPreview,
  "3d": ThreeDPreview,
  luxury: LuxuryPreview,
  scroll: ScrollPreview,
  blog: BlogPreview,
  slide: SlidePreview,
  interactive: InteractivePreview,
  "menu-bar": MenuBarPreview,
  "bento-menu": BentoMenuPreview,
  "hamburger-menu": HamburgerMenuPreview,
  "filter-menu": FilterMenuPreview,
  grid: GridPreview,
  card: CardPreview,
  fullscreen: FullscreenPreview,
  center: CenterPreview,
  parallax: ParallaxPreview,
  "interaction-button": InteractionButtonPreview,
  "smooth-transition": SmoothTransitionPreview,
  minimal: MinimalPreview,
  universal: UniversalPreview,
  "mobile-first": MobileFirstPreview,
  "desktop-first": DesktopFirstPreview
};

export function SelectionPreview({ optionId, title }: SelectionPreviewProps) {
  const PreviewComponent = previewComponents[optionId];
  
  if (!PreviewComponent) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full mx-auto mb-6 sm:mb-8 px-2 sm:px-3 md:px-4"
    >
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-2 sm:p-4 md:p-6 border border-gray-200 dark:border-gray-700">
        <div className="text-center mb-3 sm:mb-4 md:mb-6">
          <h3 className="text-sm sm:text-base md:text-lg font-semibold text-gray-800 dark:text-white mb-1 sm:mb-2 px-2" data-testid="text-preview-title">
            선택됨: {title}
          </h3>
        </div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="w-full overflow-x-auto"
          whileHover={{ scale: 1.01 }}
        >
          <PreviewComponent />
        </motion.div>
      </div>
    </motion.div>
  );
}