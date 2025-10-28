import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getBudgets } from "@/service/apiBudget";
import {
  Music,
  User,
  Link as LinkIcon,
  Wallet,
  FileSpreadsheet,
  Loader2,
  AlertTriangle,
  Eye,
  X,
} from "lucide-react";
import type { Budget, InstaPage } from "@/table-types/budget";
import CampaignDialog from "@/components/CampaignDialog";

export default function Budget() {
  const {
    data: budgets,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["budgets"],
    queryFn: getBudgets,
  });

  const [selectedBudget, setSelectedBudget] = useState<Budget | null>(null);

  if (isLoading)
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader2 className="animate-spin w-8 h-8 text-gray-600" />
      </div>
    );

  if (error)
    return (
      <div className="flex items-center justify-center h-screen text-red-600">
        <AlertTriangle className="mr-2" /> Failed to load budgets
      </div>
    );

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-6 flex items-center gap-2">
        <FileSpreadsheet className="text-black-600" />
        <CampaignDialog />
      </h1>

      {budgets?.length === 0 ? (
        <p className="text-gray-500 text-center mt-20">No budgets found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {budgets?.map((budget: Budget, index: number) => (
            <div
              key={index}
              className="bg-white p-5 rounded-2xl shadow hover:shadow-lg transition-shadow"
            >
              <h2 className="text-xl font-semibold mb-2 text-gray-800 flex items-center gap-2">
                <Wallet className="text-green-600" />
                {budget.name}
              </h2>

              <div className="text-gray-600 mb-4">
                <p className="flex items-center gap-2">
                  <Music className="w-4 h-4 text-blue-500" />
                  <span className="font-medium">{budget.song?.name}</span>
                </p>
                {budget.song?.singer && (
                  <p className="flex items-center gap-2 mt-1">
                    <User className="w-4 h-4 text-purple-500" />
                    {budget.song.singer}
                  </p>
                )}
                {budget.song?.link && (
                  <p className="flex items-center gap-2 mt-1">
                    <LinkIcon className="w-4 h-4 text-gray-500" />
                    <a
                      href={budget.song.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      Song Link
                    </a>
                  </p>
                )}
              </div>

              <div className="border-t pt-3 text-gray-700 text-sm flex justify-between items-center">
                <span>Pages: {budget.pages?.length || 0}</span>
                <span>Total: ₹{budget.totalBudget || 0}</span>
              </div>

              <button
                onClick={() => setSelectedBudget(budget)}
                className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-blue-700 transition-colors"
              >
                <Eye className="w-4 h-4" />
                View Pages
              </button>
            </div>
          ))}
        </div>
      )}
      {selectedBudget && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white w-11/12 md:w-2/3 lg:w-1/2 rounded-xl shadow-lg p-6 relative">
            <button
              onClick={() => setSelectedBudget(null)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 className="text-xl font-bold mb-4 text-gray-800 flex items-center gap-2">
              <FileSpreadsheet className="text-blue-600" />
              Pages in {selectedBudget.name}
            </h2>

            {selectedBudget.pages?.length > 0 ? (
              <table className="w-full border-collapse border border-gray-200 text-sm">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border p-2 text-left">#</th>
                    <th className="border p-2 text-left">Page Name</th>
                    <th className="border p-2 text-left">Category</th>
                    <th className="border p-2 text-left">Price</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedBudget.pages.map((page: InstaPage, idx: number) => (
                    <tr key={idx} className="hover:bg-gray-50">
                      <td className="border p-2">{idx + 1}</td>
                      <td className="border p-2">{page.name || "N/A"}</td>
                      <td className="border p-2">{page.category || "—"}</td>
                      <td className="border p-2">₹{page.price || 0}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p className="text-gray-500 text-center mt-4">
                No pages found for this campaign.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
