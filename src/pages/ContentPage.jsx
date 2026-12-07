import { Link } from "react-router-dom";

export default function ContentPage() {
  return (
    <div>
      <h1>Conteúdos</h1>
      <Link to="/coursegoal">Course Goal</Link> <br />
      <Link to="/courses">Courses</Link> <br />
      <Link to="/maingoal">Main Goal</Link> <br />
      <Link to="/delete">Delete</Link> <br />
      <Link to="/discount">Discount</Link> <br />
      <Link to="/login">Login</Link> <br />
      <Link to="/shoppingitem">Shopping Item</Link> <br />
      <Link to="/cardbox">Card Box</Link> <br />
    </div>
  );
}
