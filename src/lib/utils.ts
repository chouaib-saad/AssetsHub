import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { collection, addDoc } from "firebase/firestore";
import { db, storage } from "@/firebase";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Uploads an image to Firebase Storage and saves its metadata to Firestore.
 * @param {File} file - The image file to upload.
 * @param {string} collectionName - The Firestore collection to save metadata to.
 * @param {Object} metadata - Additional metadata to save with the image.
 * @returns {Promise<string>} - The URL of the uploaded image.
 */
export const uploadImageAndSaveMetadata = async (file, collectionName, metadata = {}) => {
  const fileName = `${Date.now()}-${file.name}`;
  const storageRef = ref(storage, `images/${fileName}`);

  // Upload the file to Firebase Storage
  await uploadBytes(storageRef, file);

  // Get the download URL of the uploaded file
  const downloadURL = await getDownloadURL(storageRef);

  // Save metadata to Firestore
  await addDoc(collection(db, collectionName), {
    ...metadata,
    image: downloadURL,
  });

  return downloadURL;
};
