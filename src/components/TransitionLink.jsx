import * as React from "react";
import { Link, useNavigate } from "react-router";

export function TransitionLink({ to, replace, state, transitionTypes, onClick, target, ...props }) {
    const navigate = useNavigate();

    function handleClick(event) {
        onClick?.(event);

        if (
            !transitionTypes?.length ||
            event.defaultPrevented ||
            event.button !== 0 ||
            (target && target !== "_self") ||
            event.metaKey ||
            event.altKey ||
            event.ctrlKey ||
            event.shiftKey
        ) {
            return;
        }

        event.preventDefault();
        React.startTransition(() => {
            for (const type of transitionTypes) {
                React.addTransitionType?.(type);
            }
            navigate(to, { replace, state });
        });
    }

    return <Link to={to} replace={replace} state={state} target={target} onClick={handleClick} {...props} />;
}
