import BadgeItem from "./BadgeItem.jsx";
import "./BadgeList.css"

export default function BadgeList({badges, userBadges}) {
    return (
        <section className="badge-list" aria-label="Badges">
            {/*{badges.map((badge) => {*/}
            {/*    const userBadge = userBadges.find(badge => badge.userBadgeId === userbadge.id);*/}
            {/*    if(!userBadge) return null*/}
            {/*    return <BadgeItem key={`${badge.id}-${badge.userBadgeId}`} {...userBadge} />*/}
            {/*})}*/}
            {badges.map((badge) => (
                <BadgeItem key={badge.id} {...badge} />
            ))}
        </section>
    );
}