import type { Recommendation } from "../types";

export default function RecommendationCard({ rec }: { rec: Recommendation }) {
  // Map confidence to color
  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 80) return "bg-green-100 text-green-800";
    if (confidence >= 60) return "bg-yellow-100 text-yellow-800";
    return "bg-red-100 text-red-800";
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-100">
      <div className="p-6">
        <div className="flex justify-between items-start">
          <h2 className="text-2xl font-bold text-gray-900">{rec.crop}</h2>
          <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getConfidenceColor(rec.confidence)}`}>
            {rec.confidence}% Match
          </span>
        </div>
        
        <div className="mt-4">
          <p className="text-gray-600 leading-relaxed">{rec.advice}</p>
        </div>
        
        {rec.expectedYield && (
          <div className="mt-5 pt-4 border-t border-gray-100">
            <p className="text-sm text-gray-500">
              <span className="font-medium text-gray-700">Expected Yield:</span> {rec.expectedYield}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
