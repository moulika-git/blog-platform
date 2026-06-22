import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function Home() {

    const [posts, setPosts] = useState([]);

    useEffect(() => {
        fetchPosts();
    }, []);

    const fetchPosts = async () => {
        try {
            const response = await API.get("/posts");
            setPosts(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    return (

        <div
            style={{
                width: "80%",
                margin: "30px auto",
                fontFamily: "Arial"
            }}
        >

            <h1 style={{ textAlign: "center" }}>
                Blog Platform
            </h1>

            <div
                style={{
                    textAlign: "center",
                    marginBottom: "30px"
                }}
            >

                <Link to="/register">
                    <button style={{ margin: "10px", padding: "10px 20px" }}>
                        Register
                    </button>
                </Link>

                <Link to="/login">
                    <button style={{ margin: "10px", padding: "10px 20px" }}>
                        Login
                    </button>
                </Link>

                <Link to="/create">
                    <button style={{ margin: "10px", padding: "10px 20px" }}>
                        Create Blog
                    </button>
                </Link>

            </div>

            <h2>All Blog Posts</h2>

            {posts.length === 0 ? (

                <p>No Blog Posts Available.</p>

            ) : (

                posts.map((post) => (

                    <div
                        key={post._id}
                        style={{
                            border: "1px solid #cccccc",
                            padding: "20px",
                            marginBottom: "20px",
                            borderRadius: "10px"
                        }}
                    >

                        <h3>{post.title}</h3>

                        <p>{post.content}</p>

                        <p>
                            <strong>Author:</strong> {post.author}
                        </p>

                        <Link to={`/post/${post._id}`}>
                            <button>
                                View Details
                            </button>
                        </Link>

                    </div>

                ))

            )}

        </div>

    );

}

export default Home;