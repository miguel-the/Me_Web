import { Layout } from './Layout.jsx';

function Comment({ comment }) {
    return (
        <div className="card w-100 mt-3">
            <div className="card-header">
                <em>{comment.author}</em>
            </div>

            <div className="card-body">
                <p>{comment.content}</p>
            </div>
        </div>
    );
}

export function Comments({ pageId, comments }) {
    return (
        <Layout title="Comments">

            <div className="pb-2 mt-4 mb-2 border-bottom">
            </div>

            <div className="row my-4">
                <div className="col-8">

                    <h3>Comments</h3>

                    <div className="card w-100 mt-3">
                        <div className="card-body">

                            <form
                                method="POST"
                                action={`/comments/${encodeURIComponent(pageId)}`}
                            >

                                <div className="form-group">
                                    <label>Add Your Comment Or Else</label>

                                    <input
                                        className="form-control mb-1"
                                        placeholder="User Name"
                                        name="author"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <textarea
                                        className="form-control mb-1"
                                        placeholder="Words"
                                        name="content"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <button
                                        type="submit"
                                        className="btn btn-primary"
                                    >
                                        Submit
                                    </button>
                                </div>

                            </form>

                        </div>
                    </div>

                    {comments.map((comment) => (
                        <Comment
                            key={comment.id}
                            comment={comment}
                        />
                    ))}

                </div>
            </div>

        </Layout>
    );
}