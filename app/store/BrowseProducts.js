//Image Imports as PlaceHolder. Will Replace once the production / database & backend is on build.
import Cakes from "@/assets/image/Cupcakes.png";
import Patries from "@/assets/image/Pastry.png";
import Wedding from "@/assets/image/weddingImage.png";
import Cupcakes from "@/assets/image/Finishing.png";
import Bananaque from "@/assets/image/Pastries.png";
import Image from "@/assets/image/Decord.png";

export const productBrowings = defineStore("broseStore", () => {
  //State Property
  const productsCategory = ref([
    {
      id: 1,
      product_name: "Birthday Cake",
      product_price: 3000,
      product_image: Cakes,
      product_category: "Birthday",
    },
    {
      id: 2,
      product_name: "Wedding Cake",
      product_price: 34000,
      product_image: Wedding,
      product_category: "Wedding",
    },
    {
      id: 3,
      product_name: "Pastries",
      product_price: 50,
      product_image: Bananaque,
      product_category: "Pastries",
    },
    {
      id: 4,
      product_name: "Banana Que",
      product_price: 5,
      product_image: Image,
      product_category: "Pastries",
    },
    {
      id: 5,
      product_name: "Birthday Cake",
      product_price: 5000,
      product_image: Cupcakes,
      product_category: "Birthday",
    },
    {
      id: 6,
      product_name: "Pandesal",
      product_price: 10,
      product_image: Patries,
      product_category: "Pastries",
    },
  ]);

  const productSelected = ref("All");

  //This is the filter area, when the button click a specific category, this will find all the related to it in the
  //Array of object.
  const productFiltering = computed(() => {
    if (productSelected.value === "All") {
      return productsCategory.value;
    }

    return productsCategory.value.filter(
      (productsCategory) =>
        productsCategory.product_category === productSelected.value,
    );
  });

  function productFilters(product_category) {
    productSelected.value = product_category;
  }

  return {
    productsCategory,
    productSelected,
    productFiltering,
    productFilters,
  };
});
