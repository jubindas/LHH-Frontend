import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getInstaPages } from "@/service/apiInstaPage";
import { createBudget } from "@/service/apiBudget";
import { toast } from "sonner";
import {
  Music,
  User,
  Link as LinkIcon,
  Instagram,
  Sparkles,
  X,
} from "lucide-react";

export default function CampaignDialog() {
  const queryClient = useQueryClient();
  const [isOpen, setIsOpen] = useState(false);

  const [campaignName, setCampaignName] = useState("");
  const [songName, setSongName] = useState("");
  const [singer, setSinger] = useState("");
  const [songLink, setSongLink] = useState("");
  const [selectedPages, setSelectedPages] = useState<string[]>([]);
  const [totalBudget, setTotalBudget] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 6;

  const { data: instaPages = [] } = useQuery({
    queryKey: ["insta-pages"],
    queryFn: getInstaPages,
  });

  useEffect(() => {
    const total = instaPages
      .filter((p) => selectedPages.includes(p._id))
      .reduce((sum, p) => sum + p.price, 0);
    setTotalBudget(total);
  }, [selectedPages, instaPages]);

  const createBudgetMutation = useMutation({
    mutationFn: createBudget,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["campaigns"] });
      toast.success("Campaign created successfully!");
      setIsOpen(false);
      setCampaignName("");
      setSongName("");
      setSinger("");
      setSongLink("");
      setSelectedPages([]);
      setCurrentPage(1);
    },
    onError: () => {
      toast.error("Failed to create campaign");
    },
  });

  const handleSubmit = () => {
    if (!campaignName.trim()) {
      toast.error("Please enter a campaign name");
      return;
    }
    if (selectedPages.length === 0) {
      toast.error("Please select at least one page");
      return;
    }

    createBudgetMutation.mutate({
      name: campaignName,
      song: { name: songName, singer, link: songLink },
      pageIds: selectedPages,
    });
  };

  const togglePageSelection = (id: string) => {
    setSelectedPages((prev) =>
      prev.includes(id) ? prev.filter((pid) => pid !== id) : [...prev, id]
    );
  };

  const filteredPages = instaPages.filter((page: any) =>
    page.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const totalPages = Math.ceil(filteredPages.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentPages = filteredPages.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  return (
    <>
      {/* Trigger Button */}
      <Button
        className="bg-purple-600 text-white hover:bg-purple-700"
        onClick={() => setIsOpen(true)}
      >
        <Sparkles className="w-4 h-4 mr-2" /> Create Campaign
      </Button>

      {isOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 animate-fadeIn">
          <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl overflow-hidden animate-slideUp">
            <div className="bg-gray-100 border-b px-6 py-4 flex justify-between items-start rounded-t-md">
              <div>
                <h2 className="text-lg font-semibold text-gray-800">
                  🎯 Create New Campaign
                </h2>
                <p className="text-sm text-gray-600">
                  Add campaign details and select pages to promote your song.
                </p>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-500 hover:text-gray-700 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
              <section>
                <h3 className="text-sm font-semibold text-gray-700 mb-2">
                  🏷️ Campaign Information
                </h3>
                <Input
                  placeholder="Enter campaign name"
                  value={campaignName}
                  onChange={(e) => setCampaignName(e.target.value)}
                />
              </section>

              <section>
                <h3 className="text-sm font-semibold text-gray-700 mb-2">
                  🎵 Song Details
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Music className="text-purple-600 w-4 h-4" />
                    <Input
                      placeholder="Song Name"
                      value={songName}
                      onChange={(e) => setSongName(e.target.value)}
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <User className="text-pink-600 w-4 h-4" />
                    <Input
                      placeholder="Singer Name"
                      value={singer}
                      onChange={(e) => setSinger(e.target.value)}
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <LinkIcon className="text-blue-600 w-4 h-4" />
                    <Input
                      placeholder="Song Link (optional)"
                      value={songLink}
                      onChange={(e) => setSongLink(e.target.value)}
                    />
                  </div>
                </div>
              </section>

              <section>
                <h3 className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                  <Instagram className="text-pink-500 w-4 h-4" /> Select
                  Instagram Pages
                </h3>

                {instaPages.length === 0 ? (
                  <p className="text-gray-500 text-sm text-center py-6">
                    No pages available.
                  </p>
                ) : (
                  <div className="space-y-3">
                    <Input
                      placeholder="Search pages..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="mb-2"
                    />

                    <div className="overflow-x-auto border rounded-lg">
                      <table className="min-w-full text-sm text-left border-collapse">
                        <thead className="bg-purple-50 text-gray-700 font-semibold">
                          <tr>
                            <th className="px-4 py-2 border">Select</th>
                            <th className="px-4 py-2 border">Page Name</th>
                            <th className="px-4 py-2 border">Category</th>
                            <th className="px-4 py-2 border">Price (₹)</th>
                          </tr>
                        </thead>
                        <tbody>
                          {currentPages.map((page: any) => {
                            const selected = selectedPages.includes(page._id);
                            return (
                              <tr
                                key={page._id}
                                className={`transition-colors ${
                                  selected
                                    ? "bg-purple-100"
                                    : "hover:bg-gray-50"
                                }`}
                              >
                                <td className="px-4 py-2 border text-center">
                                  <input
                                    type="checkbox"
                                    checked={selected}
                                    onChange={() =>
                                      togglePageSelection(page._id)
                                    }
                                  />
                                </td>
                                <td className="px-4 py-2 border font-medium text-gray-800">
                                  {page.name}
                                </td>
                                <td className="px-4 py-2 border text-gray-600">
                                  {page.category || "N/A"}
                                </td>
                                <td className="px-4 py-2 border text-gray-800 font-semibold">
                                  ₹{page.price}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>

                    <div className="flex justify-between items-center mt-2 text-sm">
                      <span>
                        Showing {startIndex + 1}–
                        {Math.min(
                          startIndex + itemsPerPage,
                          filteredPages.length
                        )}{" "}
                        of {filteredPages.length}
                      </span>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            setCurrentPage((p) => Math.max(p - 1, 1))
                          }
                          disabled={currentPage === 1}
                        >
                          Prev
                        </Button>
                        <span className="px-2 font-medium">
                          {currentPage} / {totalPages || 1}
                        </span>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            setCurrentPage((p) => Math.min(p + 1, totalPages))
                          }
                          disabled={
                            currentPage === totalPages || totalPages === 0
                          }
                        >
                          Next
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </section>

              <div className="bg-gray-100 p-3 rounded-md text-center font-semibold">
                💰 Total Budget:{" "}
                <span className="text-purple-600">₹{totalBudget}</span>
              </div>
            </div>

            <div className="p-5 bg-gray-50 flex justify-end gap-3 border-t">
              <Button
                variant="outline"
                onClick={() => setIsOpen(false)}
                className="bg-white hover:bg-gray-100"
              >
                Cancel
              </Button>
              <Button
                onClick={handleSubmit}
                className="bg-blue-600 text-white hover:bg-blue-700"
              >
                Save Campaign
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
