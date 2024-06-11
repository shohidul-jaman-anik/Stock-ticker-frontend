import { ImSearch } from "react-icons/im";
import { GrClose } from "react-icons/gr";

const SearchBar = ({ isSearchBoxExpanded, setIsSearchBoxExpanded, searchTerm, setSearchTerm }) => {
    // console.log(searchTerm)
    const handleSearchIconClick = () => {
        const searchBox = document.querySelector(".search-box");
        searchBox.classList.toggle("search-box-expanded");
        setIsSearchBoxExpanded(!isSearchBoxExpanded);
        setSearchTerm("");
    };

    return (
        <div className="search-container">
            <input
                type="text"
                className="search-box"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
            {isSearchBoxExpanded ? (
                <GrClose
                    onClick={handleSearchIconClick}
                    className="nav-icon"
                />
            ) : (
                <ImSearch
                    onClick={handleSearchIconClick}
                    className="nav-icon"
                />
            )}
        </div>
    );
};

export default SearchBar;