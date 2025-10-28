import { MoreVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useState } from "react";

import InstaPageDialog from "@/components/InstaPageDialog";
import { deleteInstaPage } from "@/service/apiInstaPage";

interface InstaPageDropdownProps {
  id: string | number;
  rowData: {
    name: string;
    category: string;
    page_link: string;
    price: number;
  };
}

export default function InstaPageDropdown({
  id,
  rowData,
}: InstaPageDropdownProps) {
  const queryClient = useQueryClient();
  const [openDialog, setOpenDialog] = useState(false);

  // ✅ Delete Mutation
  const deletePageMutation = useMutation({
    mutationFn: (pageId: string | number) => deleteInstaPage(String(pageId)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["insta-pages"] });
      toast.success("Instagram page deleted successfully");
    },
    onError: (error) => {
      console.error("Error deleting Instagram page:", error);
      toast.error("Failed to delete Instagram page");
    },
  });

  return (
    <>
      {/* 3-Dot Menu */}
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="ghost" className="h-8 w-8 p-0">
            <MoreVertical className="h-4 w-4 text-zinc-800" />
          </Button>
        </PopoverTrigger>

        <PopoverContent className="w-32 bg-zinc-800 border border-zinc-700 p-2">
          <div className="flex flex-col">
            {/* Edit Button using Dialog */}
            <InstaPageDialog
              mode="edit"
              id={id}
              initialData={rowData}
              trigger={
                <Button
                  variant="ghost"
                  className="justify-start text-zinc-200 hover:bg-zinc-700"
                >
                  Edit
                </Button>
              }
            />

            {/* Delete Button */}
            <Button
              variant="ghost"
              className="justify-start text-red-500 hover:bg-zinc-700"
              onClick={() => setOpenDialog(true)}
            >
              Delete
            </Button>
          </div>
        </PopoverContent>
      </Popover>

      {/* Confirm Delete Dialog */}
      <AlertDialog open={openDialog} onOpenChange={setOpenDialog}>
        <AlertDialogContent className="bg-white">
          <AlertDialogHeader>
            <AlertDialogTitle>
              Are you sure you want to delete this Instagram page?
            </AlertDialogTitle>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deletePageMutation.mutate(id)}
              disabled={deletePageMutation.isPending}
              className="bg-red-500"
            >
              {deletePageMutation.isPending ? "Deleting..." : "Confirm"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
