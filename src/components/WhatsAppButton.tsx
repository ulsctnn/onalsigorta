"use client";

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/905303220023"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp ile iletişime geçin"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full shadow-lg transition-transform duration-200 hover:scale-110 active:scale-95"
      style={{ backgroundColor: "#25D366" }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        fill="white"
        width="28"
        height="28"
        aria-hidden="true"
      >
        <path d="M16 .5C7.44.5.5 7.44.5 16c0 2.83.74 5.48 2.03 7.79L.5 31.5l8.01-2.1A15.45 15.45 0 0 0 16 31.5C24.56 31.5 31.5 24.56 31.5 16S24.56.5 16 .5zm0 28.3a13.74 13.74 0 0 1-7.02-1.92l-.5-.3-5.18 1.36 1.38-5.04-.33-.52A13.74 13.74 0 0 1 2.2 16C2.2 8.38 8.38 2.2 16 2.2S29.8 8.38 29.8 16 23.62 28.8 16 28.8zm7.54-10.28c-.41-.2-2.44-1.2-2.82-1.34-.38-.14-.65-.2-.93.2s-1.07 1.34-1.31 1.62c-.24.28-.48.31-.89.1-.41-.2-1.73-.64-3.3-2.03-1.22-1.09-2.04-2.43-2.28-2.84-.24-.41-.03-.63.18-.83.19-.18.41-.48.62-.72.2-.24.27-.41.41-.69.14-.28.07-.52-.03-.72-.1-.2-.93-2.24-1.27-3.07-.34-.8-.68-.69-.93-.7h-.79c-.28 0-.72.1-1.1.52-.38.41-1.44 1.41-1.44 3.44s1.47 3.99 1.68 4.27c.2.28 2.9 4.43 7.03 6.21.98.42 1.75.67 2.34.86.99.31 1.88.27 2.59.16.79-.12 2.44-.99 2.78-1.95.34-.96.34-1.78.24-1.95-.1-.17-.38-.27-.79-.48z" />
      </svg>
    </a>
  );
}
