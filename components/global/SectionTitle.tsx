import React from 'react';
import { Separator } from '@/components/ui/separator';

function SectionTitle({ text }: { text: string }) {
  return (
    <div>
      <h2 className='text-3xl font-medium tracking-wider capitalize mb-4'>
        {text}
      </h2>
      <Separator className='mb-8' />
    </div>
  );
}

export default SectionTitle;
