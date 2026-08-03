from django.core.management.base import BaseCommand
from owner.models import Owner
from experience.models import Experience
from education.models import Education
from skills.models import Skill, SkillSet
from contacts.models import Link, Contact


class Command(BaseCommand):
    help = "Seed the database with CV data for Sigurgeir Helgason"

    def handle(self, *args, **kwargs):
        self._seed_owner()
        self._seed_experience()
        self._seed_education()
        self._seed_skills()
        self._seed_links()
        self.stdout.write(self.style.SUCCESS("CV data seeded successfully."))

    def _seed_owner(self):
        Owner.objects.all().delete()
        Owner.objects.create(
            name="Sigurgeir Helgason",
            title="Full Stack Developer",
            gender="Male",
            about_info=(
                "As a highly motivated software developer with a B.Sc. in Computer Science "
                "from the University of Reykjavik, I bring a unique blend of technical skills "
                "and creative experience to the table. My background in the film industry as a "
                "video editor has given me a keen eye for detail and the ability to approach "
                "problem-solving with a creative perspective.\n\n"
                "In 2018, I founded Huginn Care, a company that leverages technology to improve "
                "registrations within the welfare industry. I am always seeking new challenges "
                "and opportunities to further develop my skills and make a meaningful impact in my field."
            ),
            home_info="Reykjavík, Iceland",
            age=0,
        )
        self.stdout.write("  Owner created.")

    def _seed_experience(self):
        Experience.objects.all().delete()
        entries = [
            dict(
                company_name="Árvakur",
                job_title="Full Stack Developer",
                starting_year=2023,
                ending_year=None,
                info=(
                    "Currently responsible for maintaining and enhancing the functionality of mbl.is "
                    "and other web platforms within the company. Primarily engaged in web development "
                    "tasks using Python, React, HTML, and CSS."
                ),
            ),
            dict(
                company_name="Arctic Theory",
                job_title="Unreal Engine Programmer",
                starting_year=2022,
                ending_year=2023,
                info=(
                    "Worked as a programmer in Unreal Engine on the game Project Existance. "
                    "Unreal Engine uses Unreal blueprint visual programming language and C++. "
                    "Main focus was on gameplay and UI in game development."
                ),
            ),
            dict(
                company_name="Huginn Care",
                job_title="Co-Founder and Project Owner",
                starting_year=2018,
                ending_year=2022,
                info=(
                    "Worked as the project owner with responsibilities including communication with "
                    "current customers, showcasing the system to potential customers, implementation "
                    "for new customers, decision making on development priorities and features."
                ),
            ),
            dict(
                company_name="Film Industry",
                job_title="Editor, Video Mixer, Producer",
                starting_year=2011,
                ending_year=2021,
                info=(
                    "Worked as a freelancer in the film industry with a main focus in the editorial "
                    "department. Edited TV shows, TV trailers, music videos, advertisements, and web "
                    "content. TV shows include Kappsmál, PJ Karsjó, Ný Sýn, Golfarinn and Spegill Spegill."
                ),
            ),
        ]
        for e in entries:
            Experience.objects.create(**e)
        self.stdout.write(f"  {len(entries)} experience entries created.")

    def _seed_education(self):
        Education.objects.all().delete()
        entries = [
            dict(
                school_name="University of Reykjavík",
                title="B.Sc. Computer Science",
                starting_year=2019,
                ending_year=2023,
                info="Graduated January 2023. Reykjavík, Iceland.",
            ),
            dict(
                school_name="Futureworks Manchester",
                title="Visual Effects and Post-production",
                starting_year=2011,
                ending_year=2012,
                info="Graduated May 2012. Manchester, England.",
            ),
        ]
        for e in entries:
            Education.objects.create(**e)
        self.stdout.write(f"  {len(entries)} education entries created.")

    def _seed_skills(self):
        Skill.objects.all().delete()
        SkillSet.objects.all().delete()

        sets = [
            dict(order=1, title="Extended Knowledge", skills=[
                ("Python", 90),
                ("Django", 85),
                ("HTML/CSS", 85),
                ("Linux OS", 80),
                ("Unreal Engine", 75),
                ("Docker", 75),
                ("Project Management", 80),
                ("Git", 85),
            ]),
            dict(order=2, title="Good Knowledge", skills=[
                ("C++", 60),
                ("JavaScript", 65),
                ("C", 55),
                ("React Native", 60),
            ]),
            dict(order=3, title="Basic Knowledge", skills=[
                ("Unity", 35),
                ("Flutter", 35),
                ("Node.js", 40),
            ]),
        ]

        for s in sets:
            skill_set = SkillSet.objects.create(order_number=s["order"], title=s["title"])
            for title, procents in s["skills"]:
                Skill.objects.create(skill_set=skill_set, title=title, procents=procents)

        self.stdout.write(f"  {len(sets)} skill sets created.")

    def _seed_links(self):
        Link.objects.all().delete()
        Contact.objects.all().delete()

        links = [
            dict(title="Email", info="sigurgeir@vivaldi.net", type="EM", order_no=1),
            dict(title="Phone", info="8479071", type="PH", order_no=2),
            dict(title="GitHub", info="https://github.com/sigurgeirhelgason", type="LI", order_no=3),
            dict(title="LinkedIn", info="https://www.linkedin.com/in/sigurgeir-helgason", type="LI", order_no=4),
        ]
        for l in links:
            Link.objects.create(**l)
            Contact.objects.create(**l)

        self.stdout.write(f"  {len(links)} contact links created.")
