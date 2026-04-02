export default function StructuredData() {
    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "Person",
                    "name": "Favour Isioma Dumkwu",
                    "url": "https://www.favourdumkwu.com",
                    "image": "https://www.favourdumkwu.com/Favour.png",
                    "jobTitle": [
                        "Software Engineer",
                        "Data Scientist",
                        "Cloud Engineer",
                        "Mechatronics Engineer"
                    ],
                    "sameAs": [
                        "https://www.linkedin.com/in/favour-dumkwu",
                        "https://github.com/dumkwufavour",
                        "https://twitter.com/dumkwu_favour"
                    ]
                }),
            }}
        />
    );
}
