<script>
  import Navbar from "$lib/components/navbar.svelte";

  const currentPage = "projects";
</script>

<svelte:head>
  <title>Projects | Data4Good</title>
  <meta
    name="description"
    content="Explore current, upcoming, and future Data4Good projects."
  />
</svelte:head>

<Navbar {currentPage} />

<main class="projects-page">
  <header class="intro-card">
    <p class="eyebrow">Data4Good projects</p>
    <h1>What We’re Working On</h1>
    <p>
      Data4Good builds free data and AI tools for nonprofits. Our projects are
      at different stages: some are in active development or testing, some are
      ready for a new team, and others are planned for a future semester. New
      volunteers begin with an orientation and are matched to a project.
    </p>
  </header>

  <section class="project-group" aria-labelledby="active-heading">
    <h2 id="active-heading">Active and testing</h2>
    <div class="project-grid">
      <article class="project-card">
        <div class="project-card-heading">
          <h3>Lighthouse</h3>
          <span class="status">Active</span>
        </div>
        <p>
          A job search and skill-matching platform that helps displaced
          nonprofit professionals identify opportunities aligned with their
          experience and aspirations.
        </p>
      </article>

      <article class="project-card">
        <div class="project-card-heading">
          <h3>Chetah 3.0</h3>
          <span class="status">Active</span>
        </div>
        <p>
          Expands Chetah’s search resources by adding knowledge capsules and
          broadening its dataset of nonprofit reports.
        </p>
      </article>

      <article class="project-card">
        <div class="project-card-heading">
          <h3>Socrates</h3>
          <span class="status">Testing</span>
        </div>
        <p>
          Developed with 1o1.org, Socrates uses structured dialogue to help
          people examine assumptions, think through decisions, and develop
          stronger questions. It supports the user’s reasoning rather than
          supplying answers.
        </p>
      </article>

      <article class="project-card">
        <div class="project-card-heading">
          <h3>Octo</h3>
          <span class="status">Active</span>
        </div>
        <p>
          Monitors trusted humanitarian sources for new reports, checks for
          duplicates, and provides fresh material for Chetah’s search system.
        </p>
      </article>

      <article class="project-card">
        <div class="project-card-heading">
          <h3>Data4Good Website</h3>
          <span class="status">Active</span>
        </div>
        <p>
          Maintains and improves the organization’s website so its work and
          information remain current and are clearly presented.
        </p>
      </article>

      <article class="project-card">
        <div class="project-card-heading">
          <h3>Hangul</h3>
          <span class="status">Active</span>
        </div>
        <p>
          Processes PDF reports and organizes their text into a consistent
          format that can be used in Chetah’s database.
        </p>
      </article>

      <article class="project-card">
        <div class="project-card-heading">
          <h3>North Star</h3>
          <span class="status">Active</span>
        </div>
        <p>
          Develops ways to connect grantmakers with nonprofits seeking
          well-aligned funding, including grant discovery, proposal support, and
          shared feedback.
        </p>
      </article>
    </div>
  </section>

  <section class="project-group" aria-labelledby="ready-heading">
    <h2 id="ready-heading">Ready for a new team</h2>
    <div class="project-grid">
      <article class="project-card">
        <div class="project-card-heading">
          <h3>Windward</h3>
          <span class="status">Ready for a new team</span>
        </div>
        <p>
          Combines air-quality, wildfire, and weather data to forecast next-day
          air conditions and provide clear, timely warnings.
        </p>
      </article>

      <article class="project-card">
        <div class="project-card-heading">
          <h3>Personas 2.0</h3>
          <span class="status">Ready for a new team</span>
        </div>
        <p>
          Refreshes the Personas chatbots using custom chatbot platforms,
          compares the results, documents the process, and prepares updated
          versions for release.
        </p>
      </article>
    </div>
  </section>

  <section class="project-group" aria-labelledby="future-heading">
    <h2 id="future-heading">Future projects</h2>
    <div class="project-grid">
      <article class="project-card">
        <div class="project-card-heading">
          <h3>Heller Report Chatbot</h3>
          <span class="status">Future semester</span>
        </div>
        <p>
          Organizes a decade of interviews with IT leaders and creates a
          chatbot that can answer questions about recurring themes, with answers
          connected to relevant reports.
        </p>
      </article>

      <article class="project-card">
        <div class="project-card-heading">
          <h3>Credibility Index</h3>
          <span class="status">Future semester</span>
        </div>
        <p>
          Explores a tool for assessing the credibility of web pages and
          documents, explaining its assessments, and supporting more reliable
          search, summarization, and data collection.
        </p>
      </article>
    </div>
  </section>
</main>

<style>
  .projects-page {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2rem;
    width: 100%;
    padding: 2rem 1.5rem 5rem;
    color: var(--text-color-main);
    box-sizing: border-box;
  }

  .intro-card,
  .project-group {
    width: min(100%, 1100px);
  }

  .intro-card {
    padding: 2.25rem 2.5rem;
    border: 1px solid rgba(35, 35, 35, 0.22);
    border-radius: 1rem;
    background: var(--background-color-light);
    box-sizing: border-box;
  }

  .eyebrow {
    margin: 0 0 0.5rem;
    font-size: 0.9rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  h1,
  h2,
  h3 {
    width: fit-content;
    margin: 0;
    color: var(--text-color-main);
    font-family: "Work Sans", sans-serif;
    font-weight: 500;
    text-decoration: underline rgba(227, 184, 120, 1) 3px;
    text-underline-offset: 0.35em;
  }

  h1 {
    margin-bottom: 1.25rem;
    font-size: clamp(2rem, 5vw, 3rem);
  }

  h2 {
    margin-bottom: 1.25rem;
    font-size: clamp(1.6rem, 3.5vw, 2.2rem);
  }

  h3 {
    font-size: 1.4rem;
  }

  p {
    color: var(--text-color-main);
    font-family: "Open Sans", sans-serif;
    font-size: 1rem;
    line-height: 1.65;
  }

  .intro-card p:last-child {
    margin-bottom: 0;
  }

  .project-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
    gap: 1rem;
  }

  .project-card {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    min-width: 0;
    padding: 1.5rem;
    border: 1px solid rgba(35, 35, 35, 0.22);
    border-radius: 1rem;
    background: var(--background-color-light);
    box-sizing: border-box;
  }

  .project-card-heading {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
  }

  .project-card p {
    margin: 0;
  }

  .status {
    display: inline-flex;
    align-items: center;
    border-radius: 999px;
    padding: 0.3rem 0.75rem;
    background: var(--button-color);
    color: var(--text-color-main);
    font-family: "Open Sans", sans-serif;
    font-size: 0.8rem;
    font-weight: 700;
  }

  @media (max-width: 640px) {
    .projects-page {
      gap: 1.5rem;
      padding: 1rem 1rem 3rem;
    }

    .intro-card,
    .project-card {
      padding: 1.25rem;
    }

    .project-card-heading {
      align-items: flex-start;
      flex-direction: column;
    }
  }
</style>
