import { useState } from "react";

const TodoForm = ({ initialData, onSubmit }) => {
  const [title, setTitle] = useState(initialData?.title || "");
  const [description, setDescription] = useState(initialData?.description || "");
  const [status, setStatus] = useState(initialData?.status || "pending");
  const [image, setImage] = useState(initialData?.image || "");

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => setImage(reader.result);
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
     if (!image) {
      alert("Please select an image!");
      return;
    }
    onSubmit({ title, description, status, image });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-xl mx-auto mt-10 bg-white border border-black rounded-2xl px-10 py-8 space-y-6"
    >
      {/* Title */}
      <input
        type="text"
        placeholder="Title *"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
        className="w-full bg-transparent border-b-2 border-black focus:outline-none pb-2 text-black placeholder-gray-500"
      />

      {/* Description */}
      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="w-full bg-transparent border-b-2 border-black focus:outline-none pb-2 resize-none h-28 text-black placeholder-gray-500"
      />

      {/* Status */}
      <div className="relative">
  <select
    value={status}
    onChange={(e) => setStatus(e.target.value)}
    className="w-full bg-white border border-black rounded-lg px-3 py-2 pr-8 focus:outline-none text-black appearance-none"
  >
    <option value="pending">Pending</option>
    <option value="completed">Completed</option>
  </select>
  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-black">
    ▼
  </div>
</div>


      {/* Image Upload */}
      <div className="space-y-2">
        <input
          type="file"
          onChange={handleImage}
          className="block w-full text-sm text-black
                     file:mr-4 file:px-4 file:py-2
                     file:border file:border-black
                     file:bg-white file:text-black
                     file:rounded-full cursor-pointer"
        />

        {image && (
          <img
            src={image}
            alt="Preview"
            className="w-32 h-32 object-cover border border-black rounded-xl"
          />
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="bg-black text-white px-8 py-2 rounded-full hover:bg-gray-900 transition"
      >
        Save
      </button>
    </form>
  );
};

export default TodoForm;
