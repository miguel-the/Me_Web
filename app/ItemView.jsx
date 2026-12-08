import { Layout } from './Layout.jsx';

function Review({ review }) {
	return (
		<div className="card w-100 mt-3">
			<div className="card-header">
				<em>{review.author}</em>
			</div>
			<div className="card-body">
				<p>{review.content}</p>
			</div>
		</div>
	);
}

export function ItemView({ item, reviews}) {
	return (
		<Layout title="Blah">
			<div className="pb-2 mt-4 mb-2 border-bottom">
				
			</div>

			<div className="row">
				
			</div>



			<div className="row my-4">
				<div className="col-8">
					<h3>Comments</h3>

					<div className="card w-100 mt-3">
						<div className="card-body">
							<form method="POST">
								<div className="form-group">
									<label>Add your Comment or Else</label>
									<input
										className="form-control mb-1"
										placeholder="User Name"
										name="author"
									/>
								</div>
								<div className="form-group">
									{/* html uses <textarea></textarea>, react treats it like input */}
									<textarea
										className="form-control mb-1"
										placeholder="Words"
										name="content"
										
									/>
								</div>
								<div className="form-group">
									<button type="submit" className="btn btn-primary">
										Submit
									</button>
								</div>
							</form>
						</div>
					</div>

					{reviews.map((review) => (
						<Review key={review.id} review={review} />
					))}
				</div>
			</div>



		</Layout>
	);
}
