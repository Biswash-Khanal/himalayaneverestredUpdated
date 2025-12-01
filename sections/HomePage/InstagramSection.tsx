import SectionDividerLine from '@/components/SectionDividerLine'
import SectionHeaderUnderline from '@/components/SectionHeaderUnderline'
import React from 'react'

const InstagramSection = () => {
  return (
<section
			id="instagram"
			className="w-full flex flex-col mt-20 gap-10 ">
			<div className="max-w-7xl mx-auto flex flex-col gap-3">
				<h2 className="">Instagram</h2>
				<SectionHeaderUnderline/>
			</div>
			

			<SectionDividerLine />
		</section>
  )
}

export default InstagramSection