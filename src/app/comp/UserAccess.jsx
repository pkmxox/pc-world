import React from 'react'

const UserAccess = () => {
  return (
    <>
       {/* <button 
      class="md:hidden flex items-center justify-center w-10 h-10 rounded-md text-slate-800 dark:text-slate-50 hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors duration-300"
      on:click={toggleMobileMenu}
      aria-label="Toggle mobile menu"
    >
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        {#if mobileMenuOpen}
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
        {:else}
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
        {/if}
      </svg>
    </button>
  </div>

  <!-- Mobile Navigation Menu -->
  {#if mobileMenuOpen}
    <div class="absolute top-20 sm:top-24 left-4 right-4 bg-slate-200/95 dark:bg-slate-800/95 backdrop-blur-md rounded-lg shadow-lg border border-slate-200 dark:border-slate-700 py-4 md:hidden">
      <nav class="flex flex-col space-y-2 px-4">
        <a 
          href="/" 
          class="px-4 py-3 rounded-md transition-colors duration-300 text-slate-800 dark:text-slate-50 hover:bg-slate-300 dark:hover:bg-slate-700 hover:text-red-500 dark:hover:text-red-500 text-lg font-semibold"
          class:active={$page.url.pathname === "/"}
          on:click={() => mobileMenuOpen = false}
        >
          Home
        </a>
        <a 
          href="/about" 
          class="px-4 py-3 rounded-md transition-colors duration-300 text-slate-800 dark:text-slate-50 hover:bg-slate-300 dark:hover:bg-slate-700 hover:text-red-500 dark:hover:text-red-500 text-lg font-semibold"
          class:active={$page.url.pathname === "/about"}
          on:click={() => mobileMenuOpen = false}
        >
          About
        </a>
        <a 
          href="/projects" 
          class="px-4 py-3 rounded-md transition-colors duration-300 text-slate-800 dark:text-slate-50 hover:bg-slate-300 dark:hover:bg-slate-700 hover:text-red-500 dark:hover:text-red-500 text-lg font-semibold"
          class:active={$page.url.pathname === "/projects"}
          on:click={() => mobileMenuOpen = false}
        >
          Projects
        </a>
        <a 
          href="/contact" 
          class="px-4 py-3 rounded-md transition-colors duration-300 text-slate-800 dark:text-slate-50 hover:bg-slate-300 dark:hover:bg-slate-700 hover:text-red-500 dark:hover:text-red-500 text-lg font-semibold"
          class:active={$page.url.pathname === "/contact"}
          on:click={() => mobileMenuOpen = false}
        >
          Contact
        </a>
      </nav>
    </div>
  {/if} */}
    </>
  )
}

export default UserAccess