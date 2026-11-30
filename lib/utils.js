export const cn = (...classes) => classes.filter(Boolean).join(" ");

export const getInitials = (name) => {
  return name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2);
};

export const getRandomColor = (str) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  const hue = hash % 360;
  return `hsl(${hue}, 65%, 55%)`;
};

export const truncate = (str, length = 100) => {
  if (str.length <= length) return str;
  return str.slice(0, length).trim() + "...";
};

export const debounce = (fn, delay) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
};

export const formatNumber = (num) => {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + "M";
  if (num >= 1000) return (num / 1000).toFixed(1) + "K";
  return num.toString();
};

export const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const isValidDataUri = (uri) => {
  if (!uri || !uri.startsWith("data:")) return false;
  const mimeMatch = uri.match(/^data:(image\/(png|jpeg|jpg|webp));base64,/);
  return !!mimeMatch;
};

export const getFileSizeFromBase64 = (base64) => {
  const base64str = base64.split(",")[1] || base64;
  return Math.round((base64str.length * 3) / 4);
};

export const compressImage = (file, maxWidth = 1200, quality = 0.8) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        let { width, height } = img;
        if (width > maxWidth) {
          height = (height * maxWidth) / width;
          width = maxWidth;
        }
        canvas.width = width;
        canvas.height = height;
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL("image/webp", quality);
        resolve(dataUrl);
      };
      img.onerror = reject;
      img.src = e.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};