import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";

function PostDetails() {

    const { id } = useParams();

    const [post, setPost] = useState(null);
    const [comments, setComments] = useState([]);
    const [userName, setUserName] = useState("");
    const [comment, setComment] = useState("");
// eslint-disable-next-line react-hooks/exhaustive-deps
    useEffect(() => {
        fetchPost();
        fetchComments();
    }, []);

    const fetchPost = async () => {
        try {
            const response = await API.get(`/posts/${id}`);
            setPost(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    const fetchComments = async () => {
        try {
            const response = await API.get(`/comments/${id}`);
            setComments(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    const addComment = async (e) => {

        e.preventDefault();

        try {

            await API.post("/comments", {
                postId: id,
                userName,
                comment
            });

            setUserName("");
            setComment("");

            fetchComments();

        } catch (error) {
            console.log(error);
        }

    };

    if (!post) {
        return <h2 style={{ textAlign: "center" }}>Loading...</h2>;
    }

    return (

        <div style={{ width: "80%", margin: "30px auto" }}>

            <h1>{post.title}</h1>

            <p>{post.content}</p>

            <h3>Author: {post.author}</h3>

            <hr />

            <h2>Comments</h2>

            {comments.map((item) => (

                <div
                    key={item._id}
                    style={{
                        border: "1px solid gray",
                        padding: "10px",
                        marginBottom: "10px"
                    }}
                >
                    <strong>{item.userName}</strong>

                    <p>{item.comment}</p>

                </div>

            ))}

            <hr />

            <h2>Add Comment</h2>

            <form onSubmit={addComment}>

                <input
                    type="text"
                    placeholder="Your Name"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    style={{
                        width: "100%",
                        padding: "10px",
                        marginBottom: "10px"
                    }}
                />

                <textarea
                    placeholder="Write Comment"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    style={{
                        width: "100%",
                        height: "100px",
                        padding: "10px",
                        marginBottom: "10px"
                    }}
                />

                <button
                    type="submit"
                    style={{
                        width: "100%",
                        padding: "10px"
                    }}
                >
                    Add Comment
                </button>

            </form>

        </div>

    );

}

export default PostDetails;