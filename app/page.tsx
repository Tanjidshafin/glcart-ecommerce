export default function HomePage() {
  return (
    <div className='min-h-screen'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12'>
        <div className='text-center'>
          <h1 className='text-4xl font-bold text-foreground mb-6'>Welcome to GldCart</h1>
          <p className='text-xl text-muted-foreground mb-8'>Your premium shopping experience awaits</p>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-8 mt-12'>
            <div className='p-6 bg-card rounded-lg border'>
              <h3 className='text-lg font-semibold mb-2'>Premium Products</h3>
              <p className='text-muted-foreground'>Discover high-quality items from trusted creators</p>
            </div>
            <div className='p-6 bg-card rounded-lg border'>
              <h3 className='text-lg font-semibold mb-2'>Ethical Shopping</h3>
              <p className='text-muted-foreground'>Support sustainable and ethical business practices</p>
            </div>
            <div className='p-6 bg-card rounded-lg border'>
              <h3 className='text-lg font-semibold mb-2'>Creator Community</h3>
              <p className='text-muted-foreground'>Connect with amazing creators and their unique products</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
