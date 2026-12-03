export default function Card(props){


  return(
<div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>{props.firstName} {props.lastName}</h2>
          <p>{props.title}</p>
         
        </div>);}