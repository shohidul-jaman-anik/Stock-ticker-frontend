const TitleInput = (props) => {
    const { title } = props;
    return (
        <div>
            <h1 className="text-lg font-bold text-custom-text-white capitalize lg:text-2xl md:my-8 mt-4">{title}</h1>
        </div>
    )
}
export default TitleInput;