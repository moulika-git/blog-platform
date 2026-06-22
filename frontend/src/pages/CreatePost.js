import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function CreatePost() {

    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [author, setAuthor] = useState("");

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await API.post("/posts", {
                title,
                content,
                author
            });

            alert("Blog Created Successfully");

            navigate("/");

        } catch (error) {

            alert("Error Creating Blog");

        }

    };

    return (

        <div
            style={{
                width: "500px",
                margin: "40px auto"
            }}
        >

            <h2>Create Blog</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    style={{
                        width: "100%",
                        padding: "10px",
                        marginBottom: "10px"
                    }}
                />

                <textarea
                    placeholder="Content"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    style={{
                        width: "100%",
                        height: "150px",
                        padding: "10px",
                        marginBottom: "10px"
                    }}
                />

                <input
                    type="text"
                    placeholder="Author"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    style={{
                        width: "100%",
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
                    Create Blog
                </button>

            </form>

        </div>

    );

}

export default CreatePost;