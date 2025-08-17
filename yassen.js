<script>
const SUPABASE_URL = "https://qroyobravszloqlxewgd.supabase.co";
const SUPABASE_ANON_KEY =eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFyb3lvYnJhdnN6bG9xaXhld2dkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU0MjEzMDIsImV4cCI6MjA3MDk5NzMwMn0.h2B1p1vHWdsg7i-jVtlJ05pxeOeQ8_8Ebi18kPx2wvs "ضع هنا API KEY بتاعك";

const supabase = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  async function getProducts() {
  const { data, error } = await supabase
    .from('products')
    .select('*');

  if (error) {
    console.error("خطأ:", error);
  } else {
    console.log("المنتجات:", data);
  }
}
async function addProduct(name, price) {
  const { data, error } = await supabase
    .from('products') // اسم الجدول اللي هتعمله
    .insert([{ name: name, price: price }]);

  if (error) {
    console.error("خطأ:", error);
  } else {
    console.log("تم الإضافة:", data);
  }
}
</script>