import { useQuery } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import { getTagsAPI } from "../features/tags/tagsApi";

export const useTags = () => {
    const token = useSelector((state) => state.auth.token);

    return useQuery({
        queryKey: ["tags"],
        queryFn: async () => {
            const res = await getTagsAPI(token);
            return res.data;
        },
        enabled: !!token,
        staleTime: 5 * 60 * 1000, // cache for 5 minutes
    });
};
