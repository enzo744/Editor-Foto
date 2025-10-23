import { useAuth } from "@clerk/nextjs";

export function usePlanAccess() {
    const { has } = useAuth();

    const isPro = has?.({ plan: "pro" }) || false;

    const isFree = !isPro; // If not pro, then free (default)

    // Define which tools are available for each plan
    const planAccess = {
        // Free plan tools
        resize: true,
        crop: true,
        adjust: true,
        text: true,

        // Pro plan tools
        background: isPro,
        ai_extender: isPro,
        ai_edit: isPro,
    };

    // Helper function to check if user has access to a specific tool
    const hasAccess = (toolId) => {
        return planAccess[toolId] === true;
    };

    const getRestrictedTools = () => {
        return Object.entries(planAccess)
            .filter(([_, hasAccess]) => !hasAccess)
            .map(([toolId]) => toolId);
    };

    const canCreateProject = (currentProjectCount) => {
        if (isPro) return true;
        return currentProjectCount < 3; // Free plan limits
    };

    const canExport = (currentExportThisMonth) => {
        if (isPro) return true;
        return currentExportThisMonth < 20; // Free plan limits
    };

    return {
        userPlan: isPro ? "pro" : "free_user",
        isPro,
        isFree,
        hasAccess,
        planAccess,
        getRestrictedTools,
        canCreateProject,
        canExport,
    };
}