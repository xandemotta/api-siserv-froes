export const toBase64 = async (url: string) => {
  try {
    const data = await fetch(url);
    const blob = await data.blob();

    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(blob);
      reader.onloadend = () => {
        const base64data = String(reader.result); // Convert to string
        resolve(base64data);
      };
      reader.onerror = (error) => {
        reject(error);
      };
    });
  } catch (error) {
    // Handle errors from fetch or other asynchronous operations
    console.error('An error occurred:', error);
    throw error; // Re-throw the error if necessary
  }
};
