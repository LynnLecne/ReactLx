import { Link } from "react-router-dom";

export default function ErrorPage() {
  return (
    <>
      <p>
        Está perdido? Volta <Link to="/">aqui</Link>!
      </p>
    </>
  );
}
