/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { Input } from "@/components/ui/input";

import { Label } from "@/components/ui/label";

import { Button } from "@/components/ui/button";

import { useState, useEffect } from "react";

import { useQueryClient, useMutation } from "@tanstack/react-query";

import { toast } from "sonner";

import { createInstaPage, updateInstaPage } from "@/service/apiInstaPage";

interface Props {
  mode: "create" | "edit";
  trigger?: React.ReactNode;
  initialData?: {
    name: string;
    category: string;
    page_link: string;
    price: number;
  };
  id?: string | number;
}

export default function InstaPageDialog({
  mode,
  trigger,
  initialData,
  id,
}: Props) {
  const [openDialog, setOpenDialog] = useState(false);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [pageLink, setPageLink] = useState("");
  const [price, setPrice] = useState("");

  const queryClient = useQueryClient();

  useEffect(() => {
    if (mode === "edit" && initialData) {
      setName(initialData.name);
      setCategory(initialData.category);
      setPageLink(initialData.page_link);
      setPrice(String(initialData.price));
    }
  }, [mode, initialData]);

  const instaPageMutation = useMutation({
    mutationFn: (data: any) =>
      mode === "create"
        ? createInstaPage(data)
        : updateInstaPage(String(id), data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["insta-pages"] });
      toast.success(
        mode === "create"
          ? "Instagram Page created successfully!"
          : "Instagram Page updated successfully!"
      );
      setOpenDialog(false);
      setName("");
      setCategory("");
      setPageLink("");
      setPrice("");
    },
    onError: (err) => {
      console.error("Failed to save Instagram page:", err);
      toast.error("Failed to save Instagram page");
    },
  });

  const handleSave = () => {
    if (!name || !category || !pageLink || !price) {
      toast.error("Please fill all required fields");
      return;
    }

    const pageData = {
      name,
      category,
      page_link: pageLink,
      price: Number(price),
    };

    instaPageMutation.mutate(pageData);
  };

  return (
    <Dialog open={openDialog} onOpenChange={setOpenDialog}>
      <DialogTrigger asChild>
        {trigger || (
          <Button className="bg-purple-600 text-white hover:bg-purple-700">
            {mode === "create" ? "Add Instagram Page" : "Edit Instagram Page"}
          </Button>
        )}
      </DialogTrigger>

      <DialogContent className="sm:max-w-[600px] bg-white text-zinc-900 border border-zinc-200 shadow-md rounded-xl">
        <DialogHeader>
          <DialogTitle className="text-zinc-900">
            {mode === "create"
              ? "Add an Instagram Page"
              : "Edit Instagram Page"}
          </DialogTitle>
          <DialogDescription className="text-zinc-500">
            Enter the Instagram Page details below.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="name" className="text-zinc-700">
              Page Name *
            </Label>
            <Input
              id="name"
              placeholder="Enter Instagram page name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-zinc-50 text-zinc-900 border border-zinc-300 placeholder:text-zinc-400"
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="category" className="text-zinc-700">
              Category *
            </Label>
            <Input
              id="category"
              placeholder="Enter category (e.g., Travel)"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="bg-zinc-50 text-zinc-900 border border-zinc-300 placeholder:text-zinc-400"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="page_link" className="text-zinc-700">
              Page Link *
            </Label>
            <Input
              id="page_link"
              placeholder="https://www.instagram.com/example/"
              value={pageLink}
              onChange={(e) => setPageLink(e.target.value)}
              className="bg-zinc-50 text-zinc-900 border border-zinc-300 placeholder:text-zinc-400"
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="price" className="text-zinc-700">
              Price (₹) *
            </Label>
            <Input
              id="price"
              type="number"
              placeholder="Enter price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="bg-zinc-50 text-zinc-900 border border-zinc-300 placeholder:text-zinc-400"
            />
          </div>
        </div>

        <div className="flex justify-end gap-2">
          <Button
            className="bg-purple-600 text-white hover:bg-purple-700"
            onClick={handleSave}
            disabled={instaPageMutation.isPending}
          >
            {instaPageMutation.isPending ? "Saving..." : "Save"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
