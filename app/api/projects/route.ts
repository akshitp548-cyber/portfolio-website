import { NextRequest, NextResponse } from "next/server"
import { promises as fs } from "fs"
import path from "path"
import { portfolioData, type Project } from "@/lib/data"

const DATA_FILE = path.join(process.cwd(), "data", "projects.json")

async function getProjects(): Promise<Project[]> {
  try {
    const data = await fs.readFile(DATA_FILE, "utf-8")
    return JSON.parse(data)
  } catch {
    // Return default projects if file doesn't exist
    return portfolioData.projects
  }
}

async function saveProjects(projects: Project[]): Promise<void> {
  const dir = path.dirname(DATA_FILE)
  await fs.mkdir(dir, { recursive: true })
  await fs.writeFile(DATA_FILE, JSON.stringify(projects, null, 2))
}

export async function GET() {
  try {
    const projects = await getProjects()
    return NextResponse.json(projects)
  } catch (error) {
    console.error("Projects API error:", error)
    return NextResponse.json(
      { error: "Failed to fetch projects" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { title, description, image, technologies, githubUrl, liveUrl } = body

    if (!title || !description) {
      return NextResponse.json(
        { error: "Title and description are required" },
        { status: 400 }
      )
    }

    const newProject: Project = {
      id: Date.now().toString(),
      title,
      description,
      image: image || "/images/project-placeholder.jpg",
      technologies: technologies || [],
      githubUrl: githubUrl || "#",
      liveUrl: liveUrl || "#",
    }

    const projects = await getProjects()
    projects.push(newProject)
    await saveProjects(projects)

    return NextResponse.json(newProject, { status: 201 })
  } catch (error) {
    console.error("Projects API error:", error)
    return NextResponse.json(
      { error: "Failed to create project" },
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get("id")

    if (!id) {
      return NextResponse.json(
        { error: "Project ID is required" },
        { status: 400 }
      )
    }

    const projects = await getProjects()
    const filteredProjects = projects.filter((p) => p.id !== id)

    if (projects.length === filteredProjects.length) {
      return NextResponse.json(
        { error: "Project not found" },
        { status: 404 }
      )
    }

    await saveProjects(filteredProjects)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Projects API error:", error)
    return NextResponse.json(
      { error: "Failed to delete project" },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, title, description, image, technologies, githubUrl, liveUrl } = body

    if (!id) {
      return NextResponse.json(
        { error: "Project ID is required" },
        { status: 400 }
      )
    }

    const projects = await getProjects()
    const projectIndex = projects.findIndex((p) => p.id === id)

    if (projectIndex === -1) {
      return NextResponse.json(
        { error: "Project not found" },
        { status: 404 }
      )
    }

    projects[projectIndex] = {
      ...projects[projectIndex],
      title: title || projects[projectIndex].title,
      description: description || projects[projectIndex].description,
      image: image || projects[projectIndex].image,
      technologies: technologies || projects[projectIndex].technologies,
      githubUrl: githubUrl || projects[projectIndex].githubUrl,
      liveUrl: liveUrl || projects[projectIndex].liveUrl,
    }

    await saveProjects(projects)

    return NextResponse.json(projects[projectIndex])
  } catch (error) {
    console.error("Projects API error:", error)
    return NextResponse.json(
      { error: "Failed to update project" },
      { status: 500 }
    )
  }
}
