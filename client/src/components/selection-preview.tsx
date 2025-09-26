import { motion, AnimatePresence } from "framer-motion";
import { User, Mail, Github, Linkedin, ExternalLink, ShoppingCart, Star, MessageCircle, ThumbsUp, Play, Pause, Heart, Eye, Calendar, BarChart3, TrendingUp, Camera } from "lucide-react";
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
    <div className="w-full aspect-video bg-white dark:bg-gray-900 rounded-lg overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="bg-gray-50 dark:bg-gray-800 px-6 py-2 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
              <ShoppingCart className="w-3 h-3 text-white" />
            </div>
            <span className="text-sm font-bold text-gray-800 dark:text-white">테크스토어</span>
          </div>
          <div className="flex items-center space-x-6 text-sm text-gray-600 dark:text-gray-400">
            <span className="hover:text-green-500 cursor-pointer">상품</span>
            <span className="hover:text-green-500 cursor-pointer">카테고리</span>
            <span className="hover:text-green-500 cursor-pointer">세일</span>
            <div className="flex items-center space-x-1">
              <ShoppingCart className="w-4 h-4" />
              <span className="bg-red-500 text-white text-xs rounded-full px-1">3</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex h-[calc(100%-48px)]">
        {/* Left Side - Featured Product */}
        <div className="flex-1 flex flex-col justify-center px-6 py-4 bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentProduct}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-xl font-bold text-gray-800 dark:text-white mb-2">{products[currentProduct]}</h1>
              <div className="flex items-center space-x-2 mb-3">
                <div className="flex space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-xs text-gray-600 dark:text-gray-300">(124 리뷰)</span>
              </div>
              <div className="flex items-center space-x-3 mb-4">
                <span className="text-lg font-bold text-green-600">₩89,000</span>
                <span className="text-sm text-gray-500 line-through">₩119,000</span>
                <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded-full">25% 할인</span>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="flex space-x-3">
            <div className="px-4 py-2 bg-green-500 text-white text-sm rounded-lg cursor-pointer hover:bg-green-600">
              장바구니 담기
            </div>
            <div className="px-4 py-2 border border-green-300 text-green-600 text-sm rounded-lg cursor-pointer hover:bg-green-50">
              위시리스트
            </div>
          </div>
        </div>

        {/* Right Side - Products Grid */}
        <div className="flex-1 px-4 py-4 bg-white dark:bg-gray-900">
          <h2 className="text-sm font-semibold text-gray-800 dark:text-white mb-3">인기 상품</h2>
          <div className="grid grid-cols-2 gap-3 h-[calc(100%-32px)]">
            {products.map((product, i) => (
              <div key={i} className={`bg-gray-100 dark:bg-gray-700 rounded-md p-3 cursor-pointer transition-all ${currentProduct === i ? 'ring-2 ring-green-500' : 'hover:bg-gray-200 dark:hover:bg-gray-600'}`}>
                <div className="aspect-square bg-gradient-to-br from-green-400 to-blue-400 opacity-20 rounded-md mb-2"></div>
                <h3 className="text-xs font-medium text-gray-800 dark:text-white">{product}</h3>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-xs font-bold text-green-600">₹89,000</span>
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
    <div className="w-full aspect-video bg-white dark:bg-gray-900 rounded-lg overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="bg-gray-50 dark:bg-gray-800 px-6 py-2 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
              <MessageCircle className="w-3 h-3 text-white" />
            </div>
            <span className="text-sm font-bold text-gray-800 dark:text-white">개발자 커뮤니티</span>
          </div>
          <div className="flex space-x-6 text-sm text-gray-600 dark:text-gray-400">
            <span className="hover:text-blue-500 cursor-pointer">홈</span>
            <span className="hover:text-blue-500 cursor-pointer">인기글</span>
            <span className="hover:text-blue-500 cursor-pointer">Q&A</span>
            <span className="hover:text-blue-500 cursor-pointer">프로필</span>
          </div>
        </div>
      </div>

      <div className="flex h-[calc(100%-48px)]">
        {/* Left Side - Featured Post */}
        <div className="flex-1 px-6 py-4 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20">
          <h2 className="text-sm font-semibold text-gray-800 dark:text-white mb-3">🔥 인기 게시글</h2>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPost}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700"
            >
              <h3 className="font-medium text-gray-800 dark:text-white mb-2">{posts[currentPost].title}</h3>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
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
        <div className="flex-1 px-4 py-4 bg-white dark:bg-gray-900">
          <h2 className="text-sm font-semibold text-gray-800 dark:text-white mb-3">최신 게시글</h2>
          <div className="space-y-2">
            {posts.map((post, i) => (
              <div key={i} className={`p-3 rounded-md cursor-pointer transition-colors ${currentPost === i ? 'bg-blue-100 dark:bg-blue-900/30 border border-blue-300 dark:border-blue-600' : 'bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600'}`}>
                <h3 className="text-xs font-medium text-gray-800 dark:text-white mb-1">{post.title}</h3>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-600 dark:text-gray-400">{post.author}</span>
                  <div className="flex items-center space-x-2 text-xs text-gray-500">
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
    <div className="w-full aspect-video bg-white dark:bg-gray-900 rounded-lg overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="bg-gray-50 dark:bg-gray-800 px-6 py-2 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
              <Camera className="w-3 h-3 text-white" />
            </div>
            <span className="text-sm font-bold text-gray-800 dark:text-white">미디어 채널</span>
          </div>
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center space-x-1 px-3 py-1 bg-red-500 text-white text-xs rounded-full hover:bg-red-600"
            >
              {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              <span>{isPlaying ? '일시정지' : '재생'}</span>
            </button>
          </div>
        </div>
      </div>

      <div className="flex h-[calc(100%-48px)]">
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
              <div className="text-center text-white">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-2">
                  {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
                </div>
                <h3 className="font-medium">{videos[currentVideo]}</h3>
                <div className="flex items-center justify-center space-x-4 mt-2 text-sm">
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
        <div className="w-64 px-4 py-4 bg-gray-50 dark:bg-gray-800">
          <h2 className="text-sm font-semibold text-gray-800 dark:text-white mb-3">추천 영상</h2>
          <div className="space-y-3">
            {videos.map((video, i) => (
              <div 
                key={i} 
                className={`cursor-pointer ${currentVideo === i ? 'opacity-100' : 'opacity-70'}`}
                onClick={() => setCurrentVideo(i)}
              >
                <div className={`aspect-video rounded-md mb-2 bg-gradient-to-br from-red-400 to-purple-600 ${currentVideo === i ? 'ring-2 ring-red-500' : ''}`}></div>
                <h3 className="text-xs font-medium text-gray-800 dark:text-white">{video}</h3>
                <div className="flex items-center space-x-2 mt-1 text-xs text-gray-500">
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
    <div className="w-full aspect-video bg-white dark:bg-gray-900 rounded-lg overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="bg-gray-50 dark:bg-gray-800 px-6 py-2 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center">
              <BarChart3 className="w-3 h-3 text-white" />
            </div>
            <span className="text-sm font-bold text-gray-800 dark:text-white">개발자 설문조사</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
            <TrendingUp className="w-4 h-4" />
            <span>실시간 결과</span>
          </div>
        </div>
      </div>

      <div className="flex h-[calc(100%-48px)]">
        {/* Left Side - Question */}
        <div className="flex-1 flex flex-col justify-center px-6 py-4 bg-gradient-to-r from-orange-50 to-yellow-50 dark:from-orange-900/20 dark:to-yellow-900/20">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuestion}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 30 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <div className="text-sm text-orange-600 dark:text-orange-400 mb-2">질문 {currentQuestion + 1}/4</div>
              <h1 className="text-xl font-bold text-gray-800 dark:text-white mb-6">{questions[currentQuestion]}</h1>
              <div className="grid grid-cols-2 gap-3">
                {options[currentQuestion].map((option, i) => (
                  <motion.div
                    key={i}
                    className="px-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg cursor-pointer hover:bg-orange-50 dark:hover:bg-orange-900/30 text-sm font-medium text-gray-700 dark:text-gray-300"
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
        <div className="flex-1 px-4 py-4 bg-white dark:bg-gray-900">
          <h2 className="text-sm font-semibold text-gray-800 dark:text-white mb-3">실시간 응답 현황</h2>
          <div className="space-y-3">
            {options[currentQuestion].map((option, i) => (
              <motion.div
                key={`${currentQuestion}-${i}`}
                initial={{ width: 0 }}
                animate={{ width: `${(responses[i] / maxResponse) * 100}%` }}
                transition={{ duration: 1, delay: i * 0.1 }}
                className="relative"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-medium text-gray-700 dark:text-gray-300">{option}</span>
                  <span className="text-xs text-gray-500">{responses[i]}명</span>
                </div>
                <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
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
    <div className="w-full aspect-video bg-white dark:bg-gray-900 rounded-lg overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="bg-gray-50 dark:bg-gray-800 px-6 py-2 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-5 h-5 bg-pink-500 rounded-full flex items-center justify-center">
              <Play className="w-3 h-3 text-white" />
            </div>
            <span className="text-sm font-bold text-gray-800 dark:text-white">플레이 존</span>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-sm text-gray-600 dark:text-gray-400">점수: <span className="font-bold text-pink-500">{score}</span></div>
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center space-x-1 px-3 py-1 bg-pink-500 text-white text-xs rounded-full hover:bg-pink-600"
            >
              {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              <span>{isPlaying ? '일시정지' : '시작'}</span>
            </button>
          </div>
        </div>
      </div>

      <div className="flex h-[calc(100%-48px)]">
        {/* Left Side - Game Area */}
        <div className="flex-1 flex flex-col justify-center px-6 py-4 bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50 dark:from-pink-900/20 dark:via-purple-900/20 dark:to-indigo-900/20">
          <div className="text-center">
            <h1 className="text-xl font-bold text-gray-800 dark:text-white mb-4">{currentGame}</h1>
            <motion.div
              className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center cursor-pointer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              animate={isPlaying ? { rotate: 360 } : {}}
              transition={isPlaying ? { duration: 2, repeat: Infinity, ease: "linear" } : {}}
              onClick={() => setScore(prev => prev + 10)}
            >
              <span className="text-2xl">🎯</span>
            </motion.div>
            <div className="flex justify-center space-x-3">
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
    <div className="w-full aspect-video bg-white dark:bg-gray-900 rounded-lg overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="bg-gray-50 dark:bg-gray-800 px-6 py-2 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-5 h-5 bg-purple-500 rounded-full flex items-center justify-center">
              <User className="w-3 h-3 text-white" />
            </div>
            <span className="text-sm font-bold text-gray-800 dark:text-white">김디자이너</span>
          </div>
          <div className="flex space-x-6 text-sm text-gray-600 dark:text-gray-400">
            <span className="hover:text-purple-500 cursor-pointer">홈</span>
            <span className="hover:text-purple-500 cursor-pointer">작품</span>
            <span className="hover:text-purple-500 cursor-pointer">소개</span>
            <span className="hover:text-purple-500 cursor-pointer">연락</span>
          </div>
        </div>
      </div>

      <div className="flex h-[calc(100%-48px)]">
        {/* Left Side - Hero Section */}
        <div className="flex-1 flex flex-col justify-center px-6 py-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
          <h1 className="text-xl font-bold text-gray-800 dark:text-white mb-2">UI/UX 디자이너</h1>
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
            사용자 중심의 디자인으로<br />
            더 나은 경험을 만듭니다
          </p>
          <div className="flex items-center space-x-3 mb-4">
            <div className="inline-flex px-4 py-2 bg-purple-500 text-white text-sm rounded-full hover:bg-purple-600 cursor-pointer">
              포트폴리오 보기
            </div>
            <div className="inline-flex px-4 py-2 border border-purple-300 dark:border-purple-600 text-purple-600 dark:text-purple-400 text-sm rounded-full hover:bg-purple-50 dark:hover:bg-purple-900/30 cursor-pointer">
              연락하기
            </div>
          </div>
          <div className="flex space-x-4">
            <Mail className="w-4 h-4 text-gray-500 dark:text-gray-400 hover:text-purple-500 cursor-pointer" />
            <Github className="w-4 h-4 text-gray-500 dark:text-gray-400 hover:text-purple-500 cursor-pointer" />
            <Linkedin className="w-4 h-4 text-gray-500 dark:text-gray-400 hover:text-purple-500 cursor-pointer" />
          </div>
        </div>

        {/* Right Side - Projects Grid */}
        <div className="flex-1 px-4 py-4 bg-white dark:bg-gray-900">
          <h2 className="text-sm font-semibold text-gray-800 dark:text-white mb-3">최근 프로젝트</h2>
          <div className="grid grid-cols-2 gap-2 h-[calc(100%-32px)]">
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

const previewComponents: Record<string, React.ComponentType> = {
  portfolio: PortfolioPreview,
  store: StorePreview,
  community: CommunityPreview,
  media: MediaPreview,
  survey: SurveyPreview,
  play: PlayPreview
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
      className="w-full mx-auto mb-8 px-4"
    >
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 border border-gray-200 dark:border-gray-700">
        <div className="text-center mb-6">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2" data-testid="text-preview-title">
            선택됨: {title}
          </h3>
        </div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="w-full"
          whileHover={{ scale: 1.01 }}
        >
          <PreviewComponent />
        </motion.div>
      </div>
    </motion.div>
  );
}