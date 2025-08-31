import { createFileRoute } from '@tanstack/react-router'
import HomePage from "../ui/page/HomePage";
// import ProductDetailPage from "../ui/page/ProductDetailPage";

export const Route = createFileRoute('/')({
  component: HomePage,
})
