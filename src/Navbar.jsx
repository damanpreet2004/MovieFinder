import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import './Navbar.css';

function Navbar() {
    const [query, setQuery] = useState("");
    const [expanded, setExpanded] = useState(false);
    const navigate = useNavigate();

    function handleSearch() {
        if (!query.trim()) return;
        navigate(`/search/${query}`);
        setExpanded(false);
    }

    function handleKeyDown(e) {
        if (e.key === "Enter") {
            handleSearch();
        }
    }

    function onSearchBtnClick() {
        if (window.innerWidth <= 768 && !expanded) {
            setExpanded(true);
        } else {
            handleSearch();
        }
    }

    return (
        <div className="nav_bar">
            <Link to="/" id="logo_link"><h4 id="MovieFinderLogo">MovieFinder</h4></Link>
            <div className={`search_container ${expanded ? 'expanded' : ''}`}>
                <input id="search_bar" type="search" placeholder="Search Movies..."
                    value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={handleKeyDown}
                    onBlur={() => { if (!query) setExpanded(false) }}
                />
                <button onClick={onSearchBtnClick} id="search_button"><img src="/src/assets/icons8-search-50.png" alt="Search" /></button>
            </div>
        </div>
    );
}
export default Navbar;
