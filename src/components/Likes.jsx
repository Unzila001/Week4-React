import {useState, useEffect} from 'react';
import {useLike} from '../hooks/apiHooks';
import {useUserContext} from '../hooks/contextHooks';

const Likes = ({mediaId}) => {
  const {user} = useUserContext();

  const [likeCount, setLikeCount] = useState(0);
  const [userLike, setUserLike] = useState(null);

  const {postLike, deleteLike, getLikeCountByMediaId, getLikeByUser} =
    useLike();

  const getLikes = async () => {
    try {
      const result = await getLikeCountByMediaId(mediaId);
      setLikeCount(result.count);
    } catch (error) {
      console.error(error);
    }

    if (user) {
      try {
        const token = localStorage.getItem('token');
        const like = await getLikeByUser(mediaId, token);
        setUserLike(like?.like_id ? like : null);
      } catch {
        setUserLike(null);
      }
    } else {
      setUserLike(null);
    }
  };

  useEffect(() => {
    getLikes();
  }, [mediaId, user]);

  const handleLike = async () => {
    const token = localStorage.getItem('token');

    try {
      if (userLike) {
        await deleteLike(userLike.like_id, token);
      } else {
        await postLike(mediaId, token);
      }

      await getLikes();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="my-4">
      <button
        disabled={!user}
        onClick={handleLike}
        className="bg-[#bdefff] text-black px-4 py-2 rounded-md cursor-pointer disabled:opacity-50"
      >
        {userLike ? '❤️ Unlike' : '♡ Like'}
      </button>

      <span className="ml-3">{likeCount} Likes</span>
    </div>
  );
};

export default Likes;
