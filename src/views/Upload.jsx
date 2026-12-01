import {useState} from 'react';
import {useForm} from '../hooks/formHooks';
import {useFile, useMedia} from '../hooks/apiHooks';
import {useNavigate} from 'react-router';

const Upload = () => {
  const [file, setFile] = useState(null);
  const {postFile} = useFile();
  const {postMedia} = useMedia();
  const navigate = useNavigate();

  const doUpload = async () => {
    try {
      const token = localStorage.getItem('token');

      // Step 1: Upload the actual Image
      const fileResult = await postFile(file, token);

      // Step 2: Save image information to Media API
      const mediaResult = await postMedia(fileResult.data, inputs, token);

      console.log('Media saved:', mediaResult);
      navigate('/');
    } catch (error) {
      console.log('Upload error:', error.message);
    }
  };

  const {inputs, handleInputChange, handleSubmit} = useForm(doUpload, {
    title: '',
    description: '',
  });

  const handleFileChange = (evt) => {
    if (evt.target.files) {
      setFile(evt.target.files[0]);
    }
  };

  return (
    <>
      <h1 className="text-3xl font-bold my-5">Upload</h1>

      <form
        onSubmit={handleSubmit}
        className="bg-[#666666] p-6 rounded-lg max-w-lg space-y-4"
      >
        <div>
          <label className="block font-bold mb-2" htmlFor="title">
            Title
          </label>
          <input
            className="w-full bg-white text-black border rounded-md p-2"
            name="title"
            type="text"
            id="title"
            value={inputs.title}
            onChange={handleInputChange}
          />
        </div>

        <div>
          <label className="block font-bold mb-2" htmlFor="description">
            Description
          </label>
          <textarea
            className="w-full bg-white text-black border rounded-md p-2"
            name="description"
            rows={5}
            id="description"
            value={inputs.description}
            onChange={handleInputChange}
          />
        </div>

        <div>
          <label className="block font-bold mb-2" htmlFor="file">
            File
          </label>
          <input
            className="w-full bg-[#454545] p-2 rounded-md cursor-pointer"
            name="file"
            type="file"
            id="file"
            accept="image/*,video/*"
            onChange={handleFileChange}
          />
        </div>

        {file && file.type.startsWith('image/') && (
          <img
            src={URL.createObjectURL(file)}
            alt="preview"
            className="w-48 rounded-lg"
          />
        )}

        <button
          type="submit"
          disabled={!file || inputs.title.length <= 3}
          className="bg-[#bdefff] text-black px-5 py-2 rounded-md cursor-pointer hover:bg-[#79d7f5] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Upload
        </button>
      </form>
    </>
  );
};

export default Upload;
