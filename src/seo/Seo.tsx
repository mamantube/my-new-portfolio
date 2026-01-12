import { Helmet } from "react-helmet-async";

interface Proops {
    title: string;
    description: string;
}

export default function Seo({ title, description}: Proops) {
    return (
        <Helmet>
            <title>{title}</title>
            <meta name="description" content={description} />

            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:type" content="website" />
        </Helmet>
    )
}