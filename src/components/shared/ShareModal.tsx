import { Check, Copy } from "lucide-react";
import Image from "next/image";
import type React from "react";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { ShareIcon } from "../ui/ShareIcon";

interface ShareModalProps {
  title: string;
  imageUrl: string;
  href: string;
}

const ShareModal = ({ title, imageUrl, href }: ShareModalProps) => {
  const [copied, setCopied] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleShareClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDialogOpen(true);
  };
  const handleCopyLink = async () => {
    const fullUrl =
      typeof window !== "undefined" ? `${window.location.origin}${href}` : href;
    try {
      // Try the modern clipboard API first
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(fullUrl);
      } else {
        // Fallback for browsers that don't support the Clipboard API
        const textArea = document.createElement("textarea");
        textArea.value = fullUrl;
        textArea.style.position = "fixed";
        textArea.style.left = "-999999px";
        textArea.style.top = "-999999px";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand("copy");
        document.body.removeChild(textArea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy link:", err);
    }
  };
  return (
    <Dialog onOpenChange={setDialogOpen} open={dialogOpen}>
      <DialogTrigger
        className="absolute top-4 right-4 group-hover:block hidden z-10"
        onClick={handleShareClick}
      >
        <ShareIcon className="text-white  transition-colors duration-300 drop-shadow-md" />
      </DialogTrigger>
      <DialogContent
        className="w-[90%] sm:w-fit min-w-[300px]"
        onClick={(e) => e.stopPropagation()}
      >
        <DialogHeader>
          <DialogTitle>Share Blog Post</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col md:flex-row gap-4 items-center bg-gray-50 p-4 rounded-lg">
          <Image
            alt={title}
            className="rounded h-16 w-32 object-cover"
            height={70}
            priority
            src={imageUrl || "/placeholder.svg"}
            width={100}
          />
          <span className="font-medium text-base break break-all">{title}</span>
        </div>

        <div className="space-y-2">
          <div className="p-2 bg-gray-100 rounded text-sm break-all">
            {typeof window !== "undefined"
              ? `${window.location.origin}${href}`
              : href}
          </div>
          <button
            className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-black text-white rounded hover:bg-gray-800 transition-colors"
            onClick={handleCopyLink}
            aria-label="Copy link to clipboard"
          >
            {copied ? (
              <Check className="h-4 w-4" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
            {copied ? "Copied!" : "Copy Link"}
          </button>
        </div>
        <div className="flex items-center justify-center space-x-4 pt-2">
          <a
            className="text-gray-600 hover:text-green-600 transition-colors"
            href={`https://wa.me/?text=${encodeURIComponent(
              `${window?.location.origin}${href}`
            )}`}
            rel="noopener noreferrer"
            target="_blank"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
          </a>
          <a
            className="text-gray-600 hover:text-black transition-colors"
            href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(
              `${window?.location.origin}${href}`
            )}&text=${encodeURIComponent(title)}`}
            rel="noopener noreferrer"
            target="_blank"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>
          <a
            className="text-gray-600 hover:text-blue-600 transition-colors"
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
              `${window?.location.origin}${href}`
            )}`}
            rel="noopener noreferrer"
            target="_blank"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
          </a>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ShareModal;
