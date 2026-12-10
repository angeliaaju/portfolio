import Link from "next/link";
export const metadata = { title: "Page not found" };
export default function NotFound(){return <main id="main" className="detail shell"><h1>Page not found</h1><p className="detail-intro">That page does not exist. It may have moved.</p><Link className="btn btn-primary" href="/">Return to portfolio</Link></main>}
