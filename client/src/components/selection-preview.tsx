import { motion } from "framer-motion";
import portfolioImage1 from "@assets/stock_images/portfolio_website_mo_3c4978d6.jpg";
import portfolioImage2 from "@assets/stock_images/portfolio_website_mo_a1a3db61.jpg";
import portfolioImage3 from "@assets/stock_images/portfolio_website_mo_0201f34b.jpg";

interface SelectionPreviewProps {
  optionId: string;
  title: string;
}

const previewData: Record<string, { images: string[]; examples: string[] }> = {
  portfolio: {
    images: [portfolioImage1, portfolioImage2, portfolioImage3],
    examples: ["개인 작업물 갤러리", "프로젝트 쇼케이스", "온라인 포트폴리오"]
  }
};

export function SelectionPreview({ optionId, title }: SelectionPreviewProps) {
  const data = previewData[optionId];
  
  if (!data) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-4xl mx-auto mb-8"
    >
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 border border-gray-200 dark:border-gray-700">
        <div className="text-center mb-6">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2" data-testid="text-preview-title">
            선택됨: {title}
          </h3>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {data.images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group cursor-pointer"
              whileHover={{ scale: 1.05 }}
            >
              <div className="aspect-video rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-700">
                <img
                  src={image}
                  alt={`${title} 예시 ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  data-testid={`img-preview-${optionId}-${index}`}
                />
              </div>
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg flex items-center justify-center">
                <span className="text-white text-sm font-medium bg-black/50 px-3 py-1 rounded-full">
                  {data.examples[index]}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}