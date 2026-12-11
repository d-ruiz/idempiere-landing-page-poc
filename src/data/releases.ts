// Installer downloads, all hosted on SourceForge.
//
// Generated once from the old idempiere.org /releases page (wp-export, captured
// 2026-12-11), then maintained by hand. When a new LTS ships: move STABLE into
// ARCHIVE, then update STABLE (and the file names in DEVELOPMENT if they
// change). /download/releases warns at build time when STABLE no longer
// matches the latest release-N branch on GitHub.

export interface DownloadFile {
  label: string;
  href: string;
}

export interface Download {
  platform: string;
  files: DownloadFile[];
}

export interface Release {
  title: string;
  /** Release date, YYYY-MM-DD, when the source page gave one. */
  date: string | null;
  downloads: Download[];
}

/** The recommended version: stable, maintained, rebuilt daily from its release branch. */
export const STABLE = {
  version: 'v13',
  name: 'Orion',
  released: '2026-03-06',
  downloads: [
    {
      "platform": "Linux",
      "files": [
        {
          "label": "64bits",
          "href": "https://sourceforge.net/projects/idempiere/files/v13/daily-server/idempiereServer13Daily.gtk.linux.x86_64.zip/download"
        }
      ]
    },
    {
      "platform": "Debian package",
      "files": [
        {
          "label": "64bits",
          "href": "https://sourceforge.net/projects/idempiere/files/v13/daily-server/idempiereServer13Daily.gtk.linux.x86_64.deb/download"
        }
      ]
    },
    {
      "platform": "Windows",
      "files": [
        {
          "label": "64bits",
          "href": "https://sourceforge.net/projects/idempiere/files/v13/daily-server/idempiereServer13Daily.win64.win64.x86_64.zip/download"
        }
      ]
    },
    {
      "platform": "macOS",
      "files": [
        {
          "label": "64bits",
          "href": "https://sourceforge.net/projects/idempiere/files/v13/daily-server/idempiereServer13Daily.macosx.cocoa.x86_64.zip/download"
        }
      ]
    }
  ] as Download[],
};

/** Daily build of the master branch: the next version, sometimes unstable. */
export const DEVELOPMENT = {
  downloads: [
    {
      "platform": "Linux",
      "files": [
        {
          "label": "64bits",
          "href": "https://sourceforge.net/projects/idempiere/files/devel/daily-server/idempiereServerDev13Daily.gtk.linux.x86_64.zip/download"
        }
      ]
    },
    {
      "platform": "Debian package",
      "files": [
        {
          "label": "64bits",
          "href": "https://sourceforge.net/projects/idempiere/files/devel/daily-server/idempiereServerDev13Daily.gtk.linux.x86_64.deb/download"
        }
      ]
    },
    {
      "platform": "Windows",
      "files": [
        {
          "label": "64bits",
          "href": "https://sourceforge.net/projects/idempiere/files/devel/daily-server/idempiereServerDev13Daily.win64.win64.x86_64.zip/download"
        }
      ]
    },
    {
      "platform": "macOS",
      "files": [
        {
          "label": "64bits",
          "href": "https://sourceforge.net/projects/idempiere/files/devel/daily-server/idempiereServerDev13Daily.macosx.cocoa.x86_64.zip/download"
        }
      ]
    }
  ] as Download[],
};

/** Every earlier release on record, newest first. Not for production use. */
export const ARCHIVE: Release[] = [
  {
    "title": "v12 Kudos",
    "date": "2024-12-24",
    "downloads": [
      {
        "platform": "Linux",
        "files": [
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v12/daily-server/idempiereServer12Daily.gtk.linux.x86_64.zip/download"
          }
        ]
      },
      {
        "platform": "Debian package",
        "files": [
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v12/daily-server/idempiereServer12Daily.gtk.linux.x86_64.deb/download"
          }
        ]
      },
      {
        "platform": "Windows",
        "files": [
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v12/daily-server/idempiereServer12Daily.win64.win64.x86_64.zip/download"
          }
        ]
      },
      {
        "platform": "macOS",
        "files": [
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v12/daily-server/idempiereServer12Daily.macosx.cocoa.x86_64.zip/download"
          }
        ]
      }
    ]
  },
  {
    "title": "v11 Synergy",
    "date": "2023-12-24",
    "downloads": [
      {
        "platform": "Linux",
        "files": [
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v11/server/idempiereServer11.gtk.linux.x86_64.zip/download"
          }
        ]
      },
      {
        "platform": "Debian package",
        "files": [
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v11/server/idempiereServer11.gtk.linux.x86_64.deb/download"
          }
        ]
      },
      {
        "platform": "Windows",
        "files": [
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v11/server/idempiereServer11.win64.win64.x86_64.zip/download"
          }
        ]
      },
      {
        "platform": "macOS",
        "files": [
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v11/server/idempiereServer11.macosx.cocoa.x86_64.zip/download"
          }
        ]
      }
    ]
  },
  {
    "title": "v10 Peace",
    "date": "2022-12-24",
    "downloads": [
      {
        "platform": "Linux",
        "files": [
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v10/server/idempiereServer10.gtk.linux.x86_64.zip/download"
          }
        ]
      },
      {
        "platform": "Debian package",
        "files": [
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v10/server/idempiereServer10.gtk.linux.x86_64.deb/download"
          }
        ]
      },
      {
        "platform": "Windows",
        "files": [
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v10/server/idempiereServer10.win64.win64.x86_64.zip/download"
          }
        ]
      },
      {
        "platform": "macOS",
        "files": [
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v10/server/idempiereServer10.macosx.cocoa.x86_64.zip/download"
          }
        ]
      }
    ]
  },
  {
    "title": "v9 Horizon",
    "date": "2021-12-24",
    "downloads": [
      {
        "platform": "Linux",
        "files": [
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v9/server/idempiereServer9.gtk.linux.x86_64.zip/download"
          }
        ]
      },
      {
        "platform": "Debian package",
        "files": [
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v9/server/idempiereServer9.gtk.linux.x86_64.deb/download"
          }
        ]
      },
      {
        "platform": "Windows",
        "files": [
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v9/server/idempiereServer9.win64.win64.x86_64.zip/download"
          }
        ]
      },
      {
        "platform": "macOS",
        "files": [
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v9/server/idempiereServer9.macosx.cocoa.x86_64.zip/download"
          }
        ]
      }
    ]
  },
  {
    "title": "v8.2 Phong",
    "date": "2020-12-20",
    "downloads": [
      {
        "platform": "Linux",
        "files": [
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v8.2/server/idempiereServer8.2.gtk.linux.x86_64.zip/download"
          }
        ]
      },
      {
        "platform": "Debian package",
        "files": [
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v8.2/server/idempiereServer8.2.gtk.linux.x86_64.deb/download"
          }
        ]
      },
      {
        "platform": "Windows",
        "files": [
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v8.2/server/idempiereServer8.2.win64.win64.x86_64.zip/download"
          }
        ]
      },
      {
        "platform": "macOS",
        "files": [
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v8.2/server/idempiereServer8.2.macosx.cocoa.x86_64.zip/download"
          }
        ]
      }
    ]
  },
  {
    "title": "v8.1 RC",
    "date": "2020-11-03",
    "downloads": [
      {
        "platform": "Linux",
        "files": [
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v8.1/server/idempiereServer8.1.gtk.linux.x86_64.zip/download"
          }
        ]
      },
      {
        "platform": "Debian package",
        "files": [
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v8.1/server/idempiereServer8.1.gtk.linux.x86_64.deb/download"
          }
        ]
      },
      {
        "platform": "Windows",
        "files": [
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v8.1/server/idempiereServer8.1.win64.win64.x86_64.zip/download"
          }
        ]
      },
      {
        "platform": "macOS",
        "files": [
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v8.1/server/idempiereServer8.1.macosx.cocoa.x86_64.zip/download"
          }
        ]
      }
    ]
  },
  {
    "title": "v7.1",
    "date": "2019-11-22",
    "downloads": [
      {
        "platform": "Linux",
        "files": [
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v7.1/server/idempiereServer7.1.gtk.linux.x86_64.zip/download"
          }
        ]
      },
      {
        "platform": "Debian package",
        "files": [
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v7.1/server/idempiereServer7.1.gtk.linux.x86_64.deb/download"
          }
        ]
      },
      {
        "platform": "Windows",
        "files": [
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v7.1/server/idempiereServer7.1.win64.win64.x86_64.zip/download"
          }
        ]
      }
    ]
  },
  {
    "title": "v6.2",
    "date": "2019-01-06",
    "downloads": [
      {
        "platform": "Linux",
        "files": [
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v6.2/server/idempiereServer6.2.gtk.linux.x86_64.zip/download"
          }
        ]
      },
      {
        "platform": "Debian package",
        "files": [
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v6.2/server/idempiereServer6.2.gtk.linux.x86_64.deb/download"
          }
        ]
      },
      {
        "platform": "Windows",
        "files": [
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v6.2/server/idempiereServer6.2.win64.win64.x86_64.zip/download"
          }
        ]
      }
    ]
  },
  {
    "title": "v6.1",
    "date": "2018-11-04",
    "downloads": [
      {
        "platform": "Linux",
        "files": [
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v6.1/server/idempiereServer6.1.gtk.linux.x86_64.zip/download"
          }
        ]
      },
      {
        "platform": "Debian package",
        "files": [
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v6.1/server/idempiereServer6.1.gtk.linux.x86_64.deb/download"
          }
        ]
      },
      {
        "platform": "Windows",
        "files": [
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v6.1/server/idempiereServer6.1.win64.win64.x86_64.zip/download"
          }
        ]
      }
    ]
  },
  {
    "title": "v5.1",
    "date": "2017-10-31",
    "downloads": [
      {
        "platform": "Linux",
        "files": [
          {
            "label": "32bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v5.1/server/idempiereServer5.1.gtk.linux.x86.zip/download"
          },
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v5.1/server/idempiereServer5.1.gtk.linux.x86_64.zip/download"
          }
        ]
      },
      {
        "platform": "Debian package",
        "files": [
          {
            "label": "32bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v5.1/server/idempiereServer5.1.gtk.linux.x86.deb/download"
          },
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v5.1/server/idempiereServer5.1.gtk.linux.x86_64.deb/download"
          }
        ]
      },
      {
        "platform": "Windows",
        "files": [
          {
            "label": "32bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v5.1/server/idempiereServer5.1.win32.win32.x86.zip/download"
          },
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v5.1/server/idempiereServer5.1.win64.win64.x86_64.zip/download"
          }
        ]
      }
    ]
  },
  {
    "title": "v4.1",
    "date": "2016-10-31",
    "downloads": [
      {
        "platform": "Linux",
        "files": [
          {
            "label": "32bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v4.1/server/idempiereServer4.1.gtk.linux.x86.zip/download"
          },
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v4.1/server/idempiereServer4.1.gtk.linux.x86_64.zip/download"
          }
        ]
      },
      {
        "platform": "Debian package",
        "files": [
          {
            "label": "32bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v4.1/server/idempiereServer4.1.gtk.linux.x86.deb/download"
          },
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v4.1/server/idempiereServer4.1.gtk.linux.x86_64.deb/download"
          }
        ]
      },
      {
        "platform": "Windows",
        "files": [
          {
            "label": "32bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v4.1/server/idempiereServer4.1.win32.win32.x86.zip/download"
          },
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v4.1/server/idempiereServer4.1.win64.win64.x86_64.zip/download"
          }
        ]
      },
      {
        "platform": "macOS",
        "files": [
          {
            "label": "32bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v4.1/server/idempiereServer4.1.cocoa.macosx.x86.zip/download"
          },
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v4.1/server/idempiereServer4.1.cocoa.macosx.x86_64.zip/download"
          }
        ]
      },
      {
        "platform": "Solaris",
        "files": [
          {
            "label": "x86",
            "href": "https://sourceforge.net/projects/idempiere/files/v4.1/server/idempiereServer4.1.gtk.solaris.x86.zip/download"
          }
        ]
      }
    ]
  },
  {
    "title": "v3.1 Maitreyi",
    "date": "2015-10-31",
    "downloads": [
      {
        "platform": "Linux",
        "files": [
          {
            "label": "32bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v3.1/server/idempiereServer3.1.gtk.linux.x86.zip/download"
          },
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v3.1/server/idempiereServer3.1.gtk.linux.x86_64.zip/download"
          }
        ]
      },
      {
        "platform": "Debian package",
        "files": [
          {
            "label": "32bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v3.1/server/idempiereServer3.1.gtk.linux.x86.deb/download"
          },
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v3.1/server/idempiereServer3.1.gtk.linux.x86_64.deb/download"
          }
        ]
      },
      {
        "platform": "Windows",
        "files": [
          {
            "label": "32bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v3.1/server/idempiereServer3.1.win32.win32.x86.zip/download"
          },
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v3.1/server/idempiereServer3.1.win64.win64.x86_64.zip/download"
          }
        ]
      },
      {
        "platform": "macOS",
        "files": [
          {
            "label": "32bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v3.1/server/idempiereServer3.1.cocoa.macosx.x86.zip/download"
          },
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v3.1/server/idempiereServer3.1.cocoa.macosx.x86_64.zip/download"
          }
        ]
      },
      {
        "platform": "Solaris",
        "files": [
          {
            "label": "x86",
            "href": "https://sourceforge.net/projects/idempiere/files/v3.1/server/idempiereServer3.1.gtk.solaris.x86.zip/download"
          }
        ]
      },
      {
        "platform": "Virtual machine (OVA)",
        "files": [
          {
            "label": "Virtual Machine",
            "href": "https://sourceforge.net/projects/idempiere/files/IVA/iva31daily/iva31daily_v201610080504.ova/download"
          },
          {
            "label": "README",
            "href": "https://sourceforge.net/projects/idempiere/files/IVA/iva31daily/"
          }
        ]
      }
    ]
  },
  {
    "title": "v2.1 daily build",
    "date": null,
    "downloads": [
      {
        "platform": "Linux",
        "files": [
          {
            "label": "32bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v2.1/daily-server/idempiereServer2.1Daily.gtk.linux.x86.zip/download"
          },
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v2.1/daily-server/idempiereServer2.1Daily.gtk.linux.x86_64.zip/download"
          }
        ]
      },
      {
        "platform": "Debian package",
        "files": [
          {
            "label": "32bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v2.1/daily-server/idempiereServer2.1Daily.gtk.linux.x86.deb/download"
          },
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v2.1/daily-server/idempiereServer2.1Daily.gtk.linux.x86_64.deb/download"
          }
        ]
      },
      {
        "platform": "Windows",
        "files": [
          {
            "label": "32bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v2.1/daily-server/idempiereServer2.1Daily.win32.win32.x86.zip/download"
          },
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v2.1/daily-server/idempiereServer2.1Daily.win64.win64.x86_64.zip/download"
          }
        ]
      },
      {
        "platform": "macOS",
        "files": [
          {
            "label": "32bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v2.1/daily-server/idempiereServer2.1Daily.cocoa.macosx.x86.zip/download"
          },
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v2.1/daily-server/idempiereServer2.1Daily.cocoa.macosx.x86_64.zip/download"
          }
        ]
      },
      {
        "platform": "Solaris",
        "files": [
          {
            "label": "x86",
            "href": "https://sourceforge.net/projects/idempiere/files/v2.1/daily-server/idempiereServer2.1Daily.gtk.solaris.x86.zip/download"
          }
        ]
      },
      {
        "platform": "Swing client",
        "files": [
          {
            "label": "Choose your platform",
            "href": "https://sourceforge.net/projects/idempiere/files/v2.1/daily-swing-client/"
          }
        ]
      }
    ]
  },
  {
    "title": "v2.1",
    "date": "2014-10-31",
    "downloads": [
      {
        "platform": "Linux",
        "files": [
          {
            "label": "32bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v2.1/server/idempiereServer.gtk.linux.x86.zip/download"
          },
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v2.1/server/idempiereServer.gtk.linux.x86_64.zip/download"
          }
        ]
      },
      {
        "platform": "Debian package",
        "files": [
          {
            "label": "32bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v2.1/server/idempiere.gtk.linux.x86_dev_20141031.deb/download"
          },
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v2.1/server/idempiere.gtk.linux.x86_64_dev_20141031.deb/download"
          }
        ]
      },
      {
        "platform": "Windows",
        "files": [
          {
            "label": "32bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v2.1/server/idempiereServer.win32.win32.x86.zip/download"
          },
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v2.1/server/idempiereServer.win32.win32.x86_64.zip/download"
          }
        ]
      },
      {
        "platform": "macOS",
        "files": [
          {
            "label": "32bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v2.1/server/idempiereServer.cocoa.macosx.x86.zip/download"
          },
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v2.1/server/idempiereServer.cocoa.macosx.x86_64.zip/download"
          }
        ]
      },
      {
        "platform": "Solaris",
        "files": [
          {
            "label": "x86",
            "href": "https://sourceforge.net/projects/idempiere/files/v2.1/server/idempiereServer.gtk.solaris.x86.zip/download"
          }
        ]
      },
      {
        "platform": "Virtual machine (OVA)",
        "files": [
          {
            "label": "Virtual Machine",
            "href": "https://sourceforge.net/projects/idempiere/files/IVA/iDempiere21.ova/download"
          },
          {
            "label": "README",
            "href": "https://sourceforge.net/projects/idempiere/files/IVA/"
          }
        ]
      }
    ]
  },
  {
    "title": "v2.0 (alpha)",
    "date": "2013-10-31",
    "downloads": [
      {
        "platform": "Linux",
        "files": [
          {
            "label": "32bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v2.0/server/idempiereServer.gtk.linux.x86.zip/download"
          },
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v2.0/server/idempiereServer.gtk.linux.x86_64.zip/download"
          }
        ]
      },
      {
        "platform": "Windows",
        "files": [
          {
            "label": "32bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v2.0/server/idempiereServer.win32.win32.x86.zip/download"
          },
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v2.0/server/idempiereServer.win32.win32.x86_64.zip/download"
          }
        ]
      },
      {
        "platform": "macOS",
        "files": [
          {
            "label": "32bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v2.0/server/idempiereServer.cocoa.macosx.x86.zip/download"
          },
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v2.0/server/idempiereServer.cocoa.macosx.x86_64.zip/download"
          }
        ]
      },
      {
        "platform": "Solaris",
        "files": [
          {
            "label": "x86",
            "href": "https://sourceforge.net/projects/idempiere/files/v2.0/server/idempiereServer.gtk.solaris.x86.zip/download"
          }
        ]
      }
    ]
  },
  {
    "title": "v1.0c Devina LTS",
    "date": "2013-06-27",
    "downloads": [
      {
        "platform": "Linux",
        "files": [
          {
            "label": "32bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v1.0c/server/idempiereServer.gtk.linux.x86.zip/download"
          },
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v1.0c/server/idempiereServer.gtk.linux.x86_64.zip/download"
          }
        ]
      },
      {
        "platform": "Windows",
        "files": [
          {
            "label": "32bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v1.0c/server/idempiereServer.win32.win32.x86.zip/download"
          },
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v1.0c/server/idempiereServer.win32.win32.x86_64.zip/download"
          }
        ]
      },
      {
        "platform": "macOS",
        "files": [
          {
            "label": "32bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v1.0c/server/idempiereServer.cocoa.macosx.x86.zip/download"
          },
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v1.0c/server/idempiereServer.cocoa.macosx.x86_64.zip/download"
          }
        ]
      },
      {
        "platform": "Solaris",
        "files": [
          {
            "label": "x86",
            "href": "https://sourceforge.net/projects/idempiere/files/v1.0c/server/idempiereServer.gtk.solaris.x86.zip/download"
          }
        ]
      }
    ]
  },
  {
    "title": "v1.0b Devina",
    "date": "2013-04-24",
    "downloads": [
      {
        "platform": "Linux",
        "files": [
          {
            "label": "32bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v1.0b/server/idempiereServer.gtk.linux.x86.zip/download"
          },
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v1.0b/server/idempiereServer.gtk.linux.x86_64.zip/download"
          }
        ]
      },
      {
        "platform": "Windows",
        "files": [
          {
            "label": "32bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v1.0b/server/idempiereServer.win32.win32.x86.zip/download"
          },
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v1.0b/server/idempiereServer.win32.win32.x86_64.zip/download"
          }
        ]
      },
      {
        "platform": "macOS",
        "files": [
          {
            "label": "32bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v1.0b/server/idempiereServer.cocoa.macosx.x86.zip/download"
          },
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v1.0b/server/idempiereServer.cocoa.macosx.x86_64.zip/download"
          }
        ]
      },
      {
        "platform": "Solaris",
        "files": [
          {
            "label": "x86",
            "href": "https://sourceforge.net/projects/idempiere/files/v1.0b/server/idempiereServer.gtk.solaris.x86.zip/download"
          }
        ]
      }
    ]
  },
  {
    "title": "v1.0a Halloween",
    "date": "2012-10-31",
    "downloads": [
      {
        "platform": "Linux",
        "files": [
          {
            "label": "32bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v1.0a/server/idempiereServer.gtk.linux.x86_v1.0a.zip/download"
          },
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v1.0a/server/idempiereServer.gtk.linux.x86_64_v1.0a.zip/download"
          }
        ]
      },
      {
        "platform": "Windows",
        "files": [
          {
            "label": "32bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v1.0a/server/idempiereServer.win32.win32.x86_v1.0a.zip/download"
          },
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v1.0a/server/idempiereServer.win32.win32.x86_64_v1.0a.zip/download"
          }
        ]
      },
      {
        "platform": "macOS",
        "files": [
          {
            "label": "32bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v1.0a/server/idempiereServer.cocoa.macosx.x86_v1.0a.zip/download"
          },
          {
            "label": "64bits",
            "href": "https://sourceforge.net/projects/idempiere/files/v1.0a/server/idempiereServer.cocoa.macosx.x86_64_v1.0a.zip/download"
          }
        ]
      }
    ]
  }
];

