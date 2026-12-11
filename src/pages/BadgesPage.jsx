import {useEffect, useState} from "react";
import BadgeItem from "../components/badges/BadgeItem.jsx";

export default function BadgesPage() {
    const [badges, setBadges] = useState([]);
    const [userBadges, setUserBadges] = useState([]);
    useEffect(() => {
        fetch("http://localhost:3001/badges")
            .then(res => res.json())
            .then(data => {setBadges(data)})
        fetch("http://localhost:3001/userBadges")
            .then(res => res.json())
            .then(data => {setUserBadges(data)})
    }, [])
    return (
        <>
            <main>
                <h1>Mes Badges</h1>
                <BadgeItem badges={badges} userBadges={userBadges} />
            </main>
        </>
    )
}