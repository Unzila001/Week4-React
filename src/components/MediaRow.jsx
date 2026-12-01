import PropTypes from 'prop-types';
import {Link, useNavigate} from 'react-router';
import {useUserContext} from '../hooks/contextHooks';
import {useMedia} from '../hooks/apiHooks';

const MediaRow = (props) => {
  const {item, selectItem, setSelectedItem} = props;
  const {user} = useUserContext();
  const {deleteMedia, modifyMedia} = useMedia();
  const navigate = useNavigate();
  const canEdit =
    user && (user.user_id === item.user_id || user.level_name === 'Admin');

  const handleDelete = async () => {
    const token = localStorage.getItem('token');

    if (!window.confirm('Are you sure you want to delete this media?')) {
      return;
    }

    try {
      await deleteMedia(item.media_id, token);
      console.log('Media deleted successfully');
      navigate(0);
    } catch (error) {
      console.error('Delete failed:', error.message);
    }
  };

  const handleModify = async () => {
    const token = localStorage.getItem('token');

    const title = window.prompt('Enter new title:', item.title);

    if (title === null || title.trim().length <= 3) return;

    const description = window.prompt(
      'Enter new description:',
      item.description,
    );

    if (description === null) return;

    try {
      await modifyMedia(item.media_id, {title, description}, token);
      console.log('Media modified successfully');
      navigate(0);
    } catch (error) {
      console.error('Modify failed:', error.message);
    }
  };

  return (
    <tr>
      <td>
        <img src={item.thumbnail} alt={item.title} />
      </td>
      <td>{item.title}</td>
      <td>{item.description}</td>
      <td>{new Date(item.created_at).toLocaleString('fi-FI')}</td>
      <td>{item.filesize}</td>
      <td>{item.media_type}</td>
      <td className="whitespace-nowrap p-3 space-x-2">
        <Link
          to="/single"
          state={item}
          className="bg-[#bdefff] text-black px-4 py-2 rounded-md"
        >
          Show
        </Link>

        {canEdit && (
          <>
            <button
              className="bg-[#bdefff] text-black px-4 py-2 rounded-md cursor-pointer"
              onClick={handleModify}
            >
              Modify
            </button>

            <button
              className="bg-[#bdefff] text-black px-4 py-2 rounded-md cursor-pointer"
              onClick={handleDelete}
            >
              Delete
            </button>
          </>
        )}
      </td>
    </tr>
  );
};

MediaRow.propTypes = {
  item: PropTypes.shape({
    media_id: PropTypes.number.isRequired,
    user_id: PropTypes.number.isRequired,
    thumbnail: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string,
    created_at: PropTypes.string.isRequired,
    filesize: PropTypes.number.isRequired,
    media_type: PropTypes.string.isRequired,
  }).isRequired,

  selectedItem: PropTypes.object,
  setSelectedItem: PropTypes.func.isRequired,
};

export default MediaRow;
