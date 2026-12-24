import { SidebarItem } from "./SidebarItem.model";

export interface SidebarCategoryItem{
    id: number;
    title: string;
    visible:boolean;
    children: SidebarItem[];
}