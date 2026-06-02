import './Welcome.css';
function Welcome({name, id}) {
    return (
        <div>
            <h3>Welcome to the App</h3>
            <h2>{name} : {id}</h2>
        </div>
    );
}
export default Welcome