function Title({
    heading = "h1",
    className = "",
    children = ""
}) {

    const CustomTag = `${heading}`;

    return (
        <CustomTag className={`card-title text-primary ${className}`}>
            { children }
        </CustomTag>
    );
}

export default Title;