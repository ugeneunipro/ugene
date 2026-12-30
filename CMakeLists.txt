# CMake is the default build system for UGENE.
# Ensure you add the Qt6_DIR variable pointing to the Qt 6 CMake package directory.
#
# For CLion developers:
#   Add Qt6_DIR variable in File → Settings → Build, Execution, Deployment → CMake.

cmake_minimum_required(VERSION 3.20)

if (CMAKE_HOST_APPLE)
    cmake_host_system_information(RESULT UGENE_HOST_ARCHITECTURE QUERY OS_PLATFORM)
    set(CMAKE_OSX_ARCHITECTURES "${UGENE_HOST_ARCHITECTURE}" CACHE STRING "Target architectures for macOS")

    # Keep the Qt 6 macOS deployment baseline used by the main branch.
    set(UGENE_OSX_DEPLOYMENT_TARGET "13.0")
    if (NOT "$ENV{MACOSX_DEPLOYMENT_TARGET}" STREQUAL "")
        set(UGENE_OSX_DEPLOYMENT_TARGET "$ENV{MACOSX_DEPLOYMENT_TARGET}")
    endif ()
    set(CMAKE_OSX_DEPLOYMENT_TARGET "${UGENE_OSX_DEPLOYMENT_TARGET}" CACHE STRING "Minimum macOS version")
endif ()

project(ugene)

if (APPLE)
    enable_language(OBJCXX)
endif ()

#set(CMAKE_VERBOSE_MAKEFILE ON)

message(STATUS "CMake version: ${CMAKE_VERSION}")
message(STATUS "CMake host architecture   : ${CMAKE_HOST_SYSTEM_PROCESSOR}")
#message(STATUS "CMake target architecture : ${CMAKE_SYSTEM_PROCESSOR}")

if(APPLE)
  message(STATUS "OSX architectures         : ${CMAKE_OSX_ARCHITECTURES}")
  message(STATUS "OSX deployment target     : ${CMAKE_OSX_DEPLOYMENT_TARGET}")
endif()

add_definitions(
        -DQT_FATAL_ASSERT
        -DQT_DISABLE_DEPRECATED_BEFORE=0x050F00
)

set(CMAKE_CXX_STANDARD 14)
set(CMAKE_DEBUG_POSTFIX "d")

# Set a default build type for single-configuration
# CMake generators if no build type is set.
if (NOT CMAKE_CONFIGURATION_TYPES AND NOT CMAKE_BUILD_TYPE)
    set(CMAKE_BUILD_TYPE Release)
endif ()

set(CMAKE_CXX_FLAGS_DEBUG "${CMAKE_CXX_FLAGS_DEBUG} -D_DEBUG")
set(CMAKE_C_FLAGS_DEBUG "${CMAKE_C_FLAGS_DEBUG} -D_DEBUG")
# Also expose _DEBUG as a regular compile definition so that AUTOMOC passes it
# to moc as well. Otherwise moc and the C++ compiler disagree on conditional
# slots guarded by "#ifdef _DEBUG" (moc would emit slots the class does not have).
add_compile_definitions($<$<CONFIG:Debug>:_DEBUG>)

include_directories(src/libs_3rdparty/qtscript/script/api)

if (WIN32)
    add_definitions(
            -D_UNICODE
            -DUNICODE
            -DUGENE_USE_BUNDLED_ZLIB
            -DNOMINMAX
            -D_XKEYCHECK_H
            -D_USE_MATH_DEFINES
    )
    string(REPLACE "/RTC1" "" CMAKE_C_FLAGS_DEBUG "${CMAKE_C_FLAGS_DEBUG}")
    string(REPLACE "/RTC1" "" CMAKE_CXX_FLAGS_DEBUG "${CMAKE_CXX_FLAGS_DEBUG}")

    if (MSVC)
        # Include source line records in the release PDBs used for crash reports.
        string(APPEND CMAKE_C_FLAGS_RELEASE " /Z7")
        string(APPEND CMAKE_CXX_FLAGS_RELEASE " /Z7")
    endif ()

    # Add map files for release binaries
    set(CMAKE_EXE_LINKER_FLAGS_RELEASE "${CMAKE_EXE_LINKER_FLAGS_RELEASE} /INCREMENTAL:NO /MAP /MAPINFO:EXPORTS /DEBUG")
    set(CMAKE_SHARED_LINKER_FLAGS_RELEASE "${CMAKE_SHARED_LINKER_FLAGS_RELEASE} /INCREMENTAL:NO /MAP /MAPINFO:EXPORTS /DEBUG")
endif ()

# Use to disable -isystem support and work in qmake mode.
# set(CMAKE_NO_SYSTEM_FROM_IMPORTED True)

if (CMAKE_COMPILER_IS_GNUCXX)
    if (CMAKE_CXX_COMPILER_VERSION VERSION_LESS 9)
        message(FATAL_ERROR "GCC version must be at least 9. Detected version: ${CMAKE_CXX_COMPILER_VERSION}")
    endif ()
    message(STATUS "Using GCC version: ${CMAKE_CXX_COMPILER_VERSION}")
    # Common warning flags for GCC
    string(CONCAT GCC_WARNING_FLAGS
            " -Wall"
            " -Werror=deprecated-copy"
            " -Werror=maybe-uninitialized"
            " -Werror=parentheses"
            " -Werror=return-type"
            " -Werror=sequence-point"
            " -Werror=switch"
            " -Werror=uninitialized"
            " -Werror=unused-parameter"
            " -Werror=unused-value"
            " -Werror=unused-variable"
            " -Wno-deprecated-declarations"
            # TODO: "-Werror=shadow=local"
    )
    string(APPEND GCC_WARNING_FLAGS)

    # Apply the warning flags
    set(CMAKE_CXX_FLAGS "${CMAKE_CXX_FLAGS} ${GCC_WARNING_FLAGS}")
    LIST(APPEND COMPILER_FLAGS -Wl,--no-undefined)
endif ()

set(CMAKE_RUNTIME_OUTPUT_DIRECTORY ${CMAKE_BINARY_DIR}/dist)
set(CMAKE_LIBRARY_OUTPUT_DIRECTORY ${CMAKE_BINARY_DIR}/dist)
set(CMAKE_ARCHIVE_OUTPUT_DIRECTORY ${CMAKE_BINARY_DIR}/dist)

if (CMAKE_GENERATOR MATCHES "Visual Studio")
    set(CMAKE_RUNTIME_OUTPUT_DIRECTORY_RELEASE ${CMAKE_BINARY_DIR}/dist)
    set(CMAKE_LIBRARY_OUTPUT_DIRECTORY_RELEASE ${CMAKE_BINARY_DIR}/dist)
    set(CMAKE_ARCHIVE_OUTPUT_DIRECTORY_RELEASE ${CMAKE_BINARY_DIR}/dist)
    set(CMAKE_RUNTIME_OUTPUT_DIRECTORY_DEBUG ${CMAKE_BINARY_DIR}/dist)
    set(CMAKE_LIBRARY_OUTPUT_DIRECTORY_DEBUG ${CMAKE_BINARY_DIR}/dist)
    set(CMAKE_ARCHIVE_OUTPUT_DIRECTORY_DEBUG ${CMAKE_BINARY_DIR}/dist)
endif ()

include(${CMAKE_SOURCE_DIR}/cmake/Environment.cmake)

# 3rd party libraries.
add_subdirectory(src/libs_3rdparty/QSpec)
add_subdirectory(src/libs_3rdparty/breakpad)
add_subdirectory(src/libs_3rdparty/qscore)
add_subdirectory(src/libs_3rdparty/qtscript)
add_subdirectory(src/libs_3rdparty/samtools)
add_subdirectory(src/libs_3rdparty/sqlite3)
add_subdirectory(src/libs_3rdparty/zlib)

# Core libraries.
add_subdirectory(src/corelibs/U2Algorithm)
add_subdirectory(src/corelibs/U2Core)
add_subdirectory(src/corelibs/U2Designer)
add_subdirectory(src/corelibs/U2Formats)
add_subdirectory(src/corelibs/U2Gui)
add_subdirectory(src/corelibs/U2Lang)
add_subdirectory(src/corelibs/U2Private)
add_subdirectory(src/corelibs/U2Script)
add_subdirectory(src/corelibs/U2Test)
add_subdirectory(src/corelibs/U2View)

# Executables.
add_subdirectory(src/plugins_checker)
add_subdirectory(src/ugenecl)
add_subdirectory(src/ugenem)
add_subdirectory(src/ugeneui)

# Plugins.
add_subdirectory(src/plugins/CoreTests)
add_subdirectory(src/plugins/GUITestBase)
add_subdirectory(src/plugins/annotator)
add_subdirectory(src/plugins/api_tests)
add_subdirectory(src/plugins/biostruct3d_view)
add_subdirectory(src/plugins/chroma_view)
add_subdirectory(src/plugins/circular_view)
add_subdirectory(src/plugins/dbi_bam)
add_subdirectory(src/plugins/dna_export)
add_subdirectory(src/plugins/dna_flexibility)
add_subdirectory(src/plugins/dna_graphpack)
add_subdirectory(src/plugins/dna_stat)
add_subdirectory(src/plugins/dotplot)
add_subdirectory(src/plugins/enzymes)
add_subdirectory(src/plugins/external_tool_support)
add_subdirectory(src/plugins/opencloning)
add_subdirectory(src/plugins/genecut)
add_subdirectory(src/plugins/genome_aligner)
add_subdirectory(src/plugins/linkdata_support)
add_subdirectory(src/plugins/orf_marker)
add_subdirectory(src/plugins/pcr)
add_subdirectory(src/plugins/perf_monitor)
add_subdirectory(src/plugins/query_designer)
add_subdirectory(src/plugins/remote_blast)
add_subdirectory(src/plugins/repeat_finder)
add_subdirectory(src/plugins/smith_waterman)
add_subdirectory(src/plugins/test_runner)
add_subdirectory(src/plugins/weight_matrix)
add_subdirectory(src/plugins/workflow_designer)

# Third party plugins.
add_subdirectory(src/plugins_3rdparty/ball)
add_subdirectory(src/plugins_3rdparty/gor4)
add_subdirectory(src/plugins_3rdparty/hmm2)
add_subdirectory(src/plugins_3rdparty/phylip)
add_subdirectory(src/plugins_3rdparty/primer3)
add_subdirectory(src/plugins_3rdparty/psipred)
add_subdirectory(src/plugins_3rdparty/ptools)
add_subdirectory(src/plugins_3rdparty/sitecon)
add_subdirectory(src/plugins_3rdparty/umuscle)
add_subdirectory(src/plugins_3rdparty/variants)

# Generate translations.
find_package(Qt6LinguistTools REQUIRED)
set(LANGUAGES "RU" "TR" "ZH")
foreach (LANG IN LISTS LANGUAGES)
    string(TOLOWER ${LANG} LANG_LOWER)
    set(TRANSLATIONS_VAR GLOBAL_TRANSLATIONS_${LANG})
    set(QM_FILE ${CMAKE_BINARY_DIR}/dist/transl_${LANG_LOWER}.qm)
    add_custom_command(
            OUTPUT ${QM_FILE}
            COMMAND Qt6::lrelease ${${TRANSLATIONS_VAR}} -qm ${QM_FILE}
            DEPENDS ${${TRANSLATIONS_VAR}}
            COMMENT "Generating translation file: ${QM_FILE}"
    )
    add_custom_target(${LANG}_translation ALL DEPENDS ${QM_FILE})
endforeach ()

# UGENE shell script
if (NOT WIN32)
    file(COPY "${CMAKE_SOURCE_DIR}/etc/shared/ugene${UGENE_BUILD_MODE_SUFFIX}" DESTINATION "${CMAKE_BINARY_DIR}/dist")
endif ()

# Update translation build target.
set(ALL_TS_FILES ${GLOBAL_TRANSLATIONS_RU} ${GLOBAL_TRANSLATIONS_TR} ${GLOBAL_TRANSLATIONS_ZH})
add_custom_target(update_all_translations)

foreach (TS_FILE IN LISTS ALL_TS_FILES)
    get_filename_component(TRANSL_DIR ${TS_FILE} DIRECTORY)
    get_filename_component(SUBPROJECT_DIR ${TRANSL_DIR} DIRECTORY)

    file(GLOB_RECURSE SUBPROJECT_SOURCES
            "${SUBPROJECT_DIR}/*.cpp"
            "${SUBPROJECT_DIR}/*.h"
            "${SUBPROJECT_DIR}/*.ui"
    )

    if (SUBPROJECT_SOURCES)
        add_custom_command(
                TARGET update_all_translations
                PRE_BUILD
                COMMAND Qt6::lupdate
                -locations absolute
                -no-ui-lines
                -I ${CMAKE_SOURCE_DIR}/src/include
                -I ${SUBPROJECT_DIR}/src
                ${SUBPROJECT_SOURCES}
                -ts ${TS_FILE}
                WORKING_DIRECTORY ${CMAKE_SOURCE_DIR}
                COMMENT "Updating ${TS_FILE}..."
        )
    endif ()
endforeach ()
