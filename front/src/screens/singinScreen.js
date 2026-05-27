import { useLocation } from "react-router-dom";
import { Container } from "react-bootstrap";

export default function SignInScreen() {
    const { search } = useLocation();
    const redirectInUrl = new URLSearchParams(search).get('redirect');
    const redirect = redirectInUrl ? redirectInUrl : '/';
    return (
        <Container className="small-container">
            <h1 className="my-3">Sign In</h1>
            <form>
                <div className="mb-3">
                    <label htmlFor="email" className="form-label">Email address</label>
                    <input id="email" type="email" className="form-control" required />
                </div>
                <div className="mb-3">
                    <label htmlFor="password" className="form-label">Password</label>
                    <input id="password" type="password" className="form-control" required />
                </div>
                <div className="mb-3">
                    <button type="submit" className="prodButton">Sign In</button>
                </div>
                <div className="mb-3">
                    New customer? {' '}
                    <a href="/signup">Create your account</a>
                </div>
            </form>
        </Container>
    );
}
